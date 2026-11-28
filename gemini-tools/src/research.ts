import { config } from "./config.js";
import { assertInteractionOk, getClient, logCall, ToolError, toToolError, withRetry } from "./gemini.js";

// ---------------------------------------------------------------------------
// Sources and inline citation markers
// ---------------------------------------------------------------------------

interface Source {
  url: string;
  title: string;
}

class SourceRegistry {
  readonly list: Source[] = [];
  private readonly index = new Map<string, number>();

  add(url: string, title?: string): number {
    const known = this.index.get(url);
    if (known) return known;
    this.list.push({ url, title: title?.trim() || hostOf(url) });
    this.index.set(url, this.list.length);
    return this.list.length;
  }
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

interface UrlCitation {
  type: string;
  url?: string;
  title?: string;
  start_index?: number;
  end_index?: number;
}

/** Move a position to the end of the current word; put the marker before closing punctuation. */
function snap(text: string, pos: number): number {
  let p = Math.min(Math.max(pos, 0), text.length);
  while (p < text.length && !/\s/.test(text[p])) p++;
  while (p > 0 && /[.,;:!?)]/.test(text[p - 1])) p--;
  return p;
}

/** Insert [n] markers after cited text segments. */
function insertMarkers(text: string, annotations: UrlCitation[], sources: SourceRegistry): string {
  const cites = annotations.filter((a) => a.type === "url_citation" && a.url);
  if (cites.length === 0) return text;
  // The API documents character offsets. If an offset is past the end of the
  // string, treat the offsets as UTF-8 byte offsets instead.
  const bytes = cites.some((a) => (a.end_index ?? 0) > text.length);
  const utf8 = Buffer.from(text, "utf8");
  const toChar = (i: number) => (bytes ? utf8.subarray(0, i).toString("utf8").length : i);

  const atPos = new Map<number, number[]>();
  for (const a of cites) {
    const n = sources.add(a.url!, a.title);
    const pos = snap(text, toChar(a.end_index ?? text.length));
    const ns = atPos.get(pos) ?? [];
    if (!ns.includes(n)) ns.push(n);
    atPos.set(pos, ns);
  }
  let out = text;
  for (const pos of [...atPos.keys()].sort((a, b) => b - a)) {
    const marks = atPos.get(pos)!.sort((a, b) => a - b).map((n) => `[${n}]`).join("");
    out = out.slice(0, pos) + " " + marks + out.slice(pos);
  }
  return out;
}

interface Extracted {
  text: string;
  queries: string[];
}

/** Text of the final model output with [n] markers, plus the search queries the model ran. */
function extract(interaction: any, sources: SourceRegistry, opts: { allOutputs?: boolean; markers?: boolean } = {}): Extracted {
  const { allOutputs = false, markers = true } = opts;
  const steps: any[] = interaction?.steps ?? [];
  const queries: string[] = [];
  for (const s of steps) {
    if (s?.type === "google_search_call") queries.push(...(s.arguments?.queries ?? []));
  }
  const outputs = steps.filter((s) => s?.type === "model_output" && Array.isArray(s.content));
  const chosen = allOutputs ? outputs : outputs.slice(-1);
  const parts: string[] = [];
  for (const step of chosen) {
    for (const block of step.content) {
      if (block?.type === "text" && typeof block.text === "string") {
        const annotations: UrlCitation[] = block.annotations ?? [];
        if (markers) parts.push(insertMarkers(block.text, annotations, sources));
        else {
          for (const a of annotations) if (a.type === "url_citation" && a.url) sources.add(a.url, a.title);
          parts.push(block.text);
        }
      }
    }
  }
  const text = parts.join("\n\n").trim() || String(interaction?.output_text ?? "").trim();
  return { text, queries: [...new Set(queries.filter(Boolean))] };
}

/** Grounding sometimes returns Google redirect links. Resolve them to the real page. */
async function resolveRedirects(sources: SourceRegistry): Promise<void> {
  await Promise.all(
    sources.list.map(async (s) => {
      if (!/^https:\/\/vertexaisearch\.cloud\.google\.com\/grounding-api-redirect\//.test(s.url)) return;
      try {
        const res = await fetch(s.url, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(5000) });
        const location = res.headers.get("location");
        if (location) s.url = location;
      } catch {
        // keep the redirect link, it still works in a browser
      }
    }),
  );
}

function sourcesMarkdown(sources: SourceRegistry): string {
  if (sources.list.length === 0) {
    return "## Quellen\n\n_Keine Quellen-Annotationen erhalten. Die Antwort ist nicht durch die Suche belegt: Fakten vor der Nutzung prüfen._";
  }
  return "## Quellen\n\n" + sources.list.map((s, i) => `${i + 1}. [${s.title.replace(/[[\]]/g, "")}](${s.url})`).join("\n");
}

const today = () => new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// quick: one model call with Google Search grounding
// ---------------------------------------------------------------------------

const QUICK_INSTRUCTION = [
  "You are a careful research assistant. Use Google Search for every factual claim.",
  "Answer in the language of the question, in Markdown, without a top-level heading.",
  "Start with a two to three sentence summary, then the key facts as bullet points.",
  "Give each number with its date and unit. If data is missing or unclear, say so; never estimate silently.",
  `Today is ${today()}.`,
].join(" ");

async function groundedCall(tool: string, input: string, instruction: string, sources: SourceRegistry): Promise<Extracted> {
  const model = config.researchModel;
  const started = Date.now();
  try {
    const ai = getClient();
    const interaction: any = await withRetry(() =>
      ai.interactions.create({
        model,
        input,
        system_instruction: instruction,
        tools: [{ type: "google_search" }],
        store: false,
      }),
    );
    const result = extract(interaction, sources);
    assertInteractionOk(interaction, result.text.length > 0);
    logCall({ tool, model, ok: true, ms: Date.now() - started, detail: `queries=${result.queries.length}`, usage: interaction.usage });
    return result;
  } catch (err) {
    const te = toToolError(err);
    logCall({ tool, model, ok: false, ms: Date.now() - started, detail: te.code });
    throw te;
  }
}

async function plainCall(tool: string, input: string, instruction: string): Promise<string> {
  const model = config.researchModel;
  const started = Date.now();
  try {
    const ai = getClient();
    const interaction: any = await withRetry(() =>
      ai.interactions.create({ model, input, system_instruction: instruction, store: false }),
    );
    const text = String(interaction.output_text ?? "").trim();
    assertInteractionOk(interaction, text.length > 0);
    logCall({ tool, model, ok: true, ms: Date.now() - started, usage: interaction.usage });
    return text;
  } catch (err) {
    const te = toToolError(err);
    logCall({ tool, model, ok: false, ms: Date.now() - started, detail: te.code });
    throw te;
  }
}

export async function researchQuick(question: string): Promise<string> {
  const sources = new SourceRegistry();
  const { text, queries } = await groundedCall("research:quick", question, QUICK_INSTRUCTION, sources);
  await resolveRedirects(sources);
  const meta = [
    `Modell: ${config.researchModel}`,
    "Google-Search-Grounding",
    queries.length ? `Suchanfragen: ${queries.map((q) => `"${q}"`).join(", ")}` : undefined,
    `Abruf: ${today()}`,
  ].filter(Boolean);
  return `${text}\n\n${sourcesMarkdown(sources)}\n\n---\n_${meta.join(" · ")}_`;
}

// ---------------------------------------------------------------------------
// deep: the Deep Research agent (Interactions API, background), with a
// multi-step grounding fallback when the agent is not available
// ---------------------------------------------------------------------------

const DEEP_PREFIX = [
  "Write the report in the language of the question below.",
  "Put a short summary first. Give every figure with its date and source.",
  "If specific figures are not available, say so explicitly instead of estimating.",
  "End with a numbered list of sources with full URLs.",
  "",
  "Question:",
].join("\n");

export interface Progress {
  (elapsedSeconds: number, message: string): Promise<void>;
}

const AGENT_MISSING = new Set(["model_not_found", "not_found", "unimplemented", "invalid_request", "parameter_unknown"]);

export async function researchDeep(question: string, onProgress: Progress): Promise<string> {
  if (config.deepMode === "multistep") return researchMultiStep(question, "GEMINI_DEEP_MODE=multistep");

  const agent = config.deepAgent;
  const started = Date.now();
  let id: string;
  try {
    const ai = getClient();
    const created: any = await withRetry(() =>
      ai.interactions.create({
        agent,
        input: `${DEEP_PREFIX}\n${question}`,
        background: true,
        store: true,
        agent_config: { type: "deep-research", visualization: "off", thinking_summaries: "none" },
      } as any),
    );
    id = created.id;
    logCall({ tool: "research:deep:start", model: agent, ok: true, ms: Date.now() - started, detail: `interaction=${id}` });
  } catch (err) {
    const te = toToolError(err);
    logCall({ tool: "research:deep:start", model: agent, ok: false, ms: Date.now() - started, detail: te.code });
    if (AGENT_MISSING.has(te.code)) return researchMultiStep(question, `Deep-Research-Agent nicht verfügbar (${te.code}: ${te.message})`);
    throw te;
  }
  return waitForDeep(id, onProgress, started);
}

async function waitForDeep(id: string, onProgress: Progress, started = Date.now()): Promise<string> {
  const ai = getClient();
  const deadline = started + config.deepMaxWaitSeconds * 1000;
  for (;;) {
    let interaction: any;
    try {
      interaction = await withRetry(() => ai.interactions.get(id));
    } catch (err) {
      throw toToolError(err);
    }
    const status: string = interaction.status;
    if (status === "completed") {
      const report = await formatDeep(interaction);
      logCall({ tool: "research:deep", model: config.deepAgent, ok: true, ms: Date.now() - started, detail: `interaction=${id}`, usage: interaction.usage });
      return report;
    }
    if (["failed", "cancelled", "incomplete", "budget_exceeded"].includes(status)) {
      try {
        assertInteractionOk(interaction, false);
      } catch (err) {
        const te = toToolError(err);
        logCall({ tool: "research:deep", model: config.deepAgent, ok: false, ms: Date.now() - started, detail: te.code });
        throw te;
      }
    }
    const elapsed = Math.round((Date.now() - started) / 1000);
    if (Date.now() > deadline) {
      return [
        `Deep Research läuft noch (Status: ${status}, ${elapsed} s).`,
        `Interaction-ID: \`${id}\``,
        "Rufe später `research_result` mit dieser ID auf, um den Bericht abzuholen. Das startet keine neue Recherche und kostet nichts extra.",
      ].join("\n\n");
    }
    await onProgress(elapsed, `Deep Research läuft (${status}), ${elapsed} s`);
    await new Promise((r) => setTimeout(r, 15000));
  }
}

async function formatDeep(interaction: any): Promise<string> {
  // The agent usually writes its own numbered source list with URLs. Then the
  // report is returned as written. Otherwise add [n] markers and our list.
  const plain = extract(interaction, new SourceRegistry(), { allOutputs: true, markers: false }).text;
  let body = plain;
  if (!/https?:\/\//.test(plain)) {
    const sources = new SourceRegistry();
    const marked = extract(interaction, sources, { allOutputs: true, markers: true }).text;
    await resolveRedirects(sources);
    body = `${marked}\n\n${sourcesMarkdown(sources)}`;
  }
  return `${body}\n\n---\n_Agent: ${config.deepAgent} (Gemini Deep Research, Interactions API) · Interaction: ${interaction.id} · Abruf: ${today()}_`;
}

/** Fetch a Deep Research report that was still running when the tool returned. */
export async function researchResult(id: string): Promise<string> {
  const ai = getClient();
  const interaction: any = await withRetry(() => ai.interactions.get(id)).catch((err) => {
    throw toToolError(err);
  });
  if (interaction.status === "completed") return formatDeep(interaction);
  assertInteractionOk(interaction, false);
  return `Deep Research läuft noch (Status: ${interaction.status}). Später erneut abfragen.`;
}

async function researchMultiStep(question: string, reason: string): Promise<string> {
  const sources = new SourceRegistry();
  const plan = await plainCall(
    "research:deep:plan",
    `Break this research question into 3 or 4 focused sub-questions for web search, in the language of the question. ` +
      `One sub-question per line. No numbering, no other text.\n\nQuestion: ${question}`,
    "You plan web research. Output only the sub-questions.",
  );
  const subQuestions = plan
    .split("\n")
    .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
    .filter((l) => l.length > 5)
    .slice(0, 4);
  if (subQuestions.length === 0) throw new ToolError("plan_failed", "Konnte die Frage nicht in Teilfragen zerlegen.");

  const notes: string[] = [];
  for (const sub of subQuestions) {
    const { text } = await groundedCall("research:deep:search", sub, QUICK_INSTRUCTION, sources);
    notes.push(`### ${sub}\n\n${text}`);
  }
  await resolveRedirects(sources);

  const report = await plainCall(
    "research:deep:synthesis",
    `Research question: ${question}\n\nResearch notes with numbered citations:\n\n${notes.join("\n\n")}`,
    [
      "Write a Markdown research report from the notes, in the language of the research question.",
      "Start with a short summary, then sections. Use only facts from the notes and keep their [n] citations exactly.",
      "Give figures with dates. Where the notes disagree or lack data, say so. No top-level heading, no source list.",
    ].join(" "),
  );

  const meta = [
    `Modus: mehrstufige Grounding-Recherche (${reason})`,
    `Modell: ${config.researchModel}`,
    `${subQuestions.length + 2} API-Calls`,
    `Abruf: ${today()}`,
  ];
  return `${report}\n\n${sourcesMarkdown(sources)}\n\n---\n_${meta.join(" · ")}_`;
}
