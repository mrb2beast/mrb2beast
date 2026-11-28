import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";
import { config } from "./config.js";

/** An error with a short code and a message a person can act on. */
export class ToolError extends Error {
  constructor(public readonly code: string, message: string) {
    super(message);
  }
}

let client: GoogleGenAI | undefined;

export function getClient(): GoogleGenAI {
  const apiKey = config.apiKey();
  if (!apiKey) {
    throw new ToolError(
      "missing_key",
      "GEMINI_API_KEY fehlt. Lege einen Key in Google AI Studio an (https://aistudio.google.com/apikey) " +
        "und schreibe ihn in gemini-tools/.env (GEMINI_API_KEY=...) oder setze die Umgebungsvariable. " +
        "Danach den MCP-Server neu starten (in Claude Code: /mcp).",
    );
  }
  client ??= new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });
  return client;
}

// ---------------------------------------------------------------------------
// Logging: one JSON line per API call in logs/calls.jsonl and one line on stderr.
// stdout is reserved for the MCP protocol.
// ---------------------------------------------------------------------------

export interface CallLog {
  tool: string;
  model: string;
  ok: boolean;
  ms: number;
  detail?: string;
  usage?: unknown;
}

export function logCall(entry: CallLog): void {
  const line = { ts: new Date().toISOString(), ...entry };
  process.stderr.write(
    `[gemini-tools] ${entry.tool} model=${entry.model} ${entry.ok ? "ok" : "ERROR"} ${(entry.ms / 1000).toFixed(1)}s` +
      (entry.detail ? ` ${entry.detail}` : "") + "\n",
  );
  try {
    mkdirSync(path.dirname(config.logFile), { recursive: true });
    appendFileSync(config.logFile, JSON.stringify(line) + "\n");
  } catch {
    // Logging must never break a tool call.
  }
}

// ---------------------------------------------------------------------------
// Budget: hard caps per server process, so a loop can not run up costs.
// ---------------------------------------------------------------------------

const counters = { calls: 0, deep: 0 };

export function takeBudget(kind: "call" | "deep"): void {
  if (counters.calls >= config.maxCalls) {
    throw new ToolError(
      "budget",
      `Limit erreicht: ${config.maxCalls} Gemini-Tool-Calls in dieser Sitzung (GEMINI_TOOLS_MAX_CALLS). ` +
        "Frag den Nutzer, ob weitere Calls in Ordnung sind. Dann den Server neu starten (/mcp) oder das Limit erhöhen.",
    );
  }
  if (kind === "deep" && counters.deep >= config.maxDeep) {
    throw new ToolError(
      "budget",
      `Limit erreicht: ${config.maxDeep} Deep-Research-Calls in dieser Sitzung (GEMINI_TOOLS_MAX_DEEP). ` +
        "Ein Deep-Research-Call kostet ca. 1–3 USD. Frag den Nutzer, bevor du das Limit erhöhst.",
    );
  }
  counters.calls++;
  if (kind === "deep") counters.deep++;
}

// ---------------------------------------------------------------------------
// Error mapping
// ---------------------------------------------------------------------------

const BLOCK_CODES = new Set([
  "safety", "recitation", "language", "prohibited_content", "spii", "blocklist",
  "image_safety", "image_prohibited_content", "image_recitation", "image_other", "content_blocked",
]);

interface RawError {
  status?: number;
  code?: string;
  message: string;
}

/**
 * Errors reach us in several shapes: SDK HTTP errors carry the JSON body as a
 * string in `body` (Interactions: {error:{code:"rate_limit_exceeded",...}},
 * Google front end: [{error:{code:400,status:"INVALID_ARGUMENT",...}}]),
 * our own calls pass {error:{code,message}}.
 */
function readRawError(err: unknown): RawError {
  const e = err as Record<string, any> | undefined;
  const status: number | undefined =
    typeof e?.status === "number" ? e.status : typeof e?.statusCode === "number" ? e.statusCode : undefined;
  let inner: Record<string, any> | undefined = typeof e?.error === "object" && e.error && !e.error.httpMeta ? (e.error.error ?? e.error) : undefined;
  if (!inner && typeof e?.body === "string") {
    try {
      let body = JSON.parse(e.body);
      if (Array.isArray(body)) body = body[0];
      inner = body?.error ?? body;
    } catch {
      // body is not JSON
    }
  }
  let code: string | undefined = typeof inner?.code === "string" ? inner.code : undefined;
  if (!code && typeof inner?.status === "string") code = inner.status;
  if (!code && typeof e?.code === "string") code = e.code;
  const reasons = Array.isArray(inner?.details) ? inner.details.map((d: any) => d?.reason).filter(Boolean).join(" ") : "";
  const message = [inner?.message ?? e?.message ?? String(err), reasons].filter(Boolean).join(" ");
  return { status, code: code?.toLowerCase(), message: String(message) };
}

export function toToolError(err: unknown): ToolError {
  if (err instanceof ToolError) return err;
  const { status, code, message } = readRawError(err);
  const short = message.length > 400 ? message.slice(0, 400) + " …" : message;
  const name = (err as Error | undefined)?.name ?? "";
  const cause = String((err as any)?.cause?.code ?? (err as any)?.cause?.message ?? "");

  if (code && BLOCK_CODES.has(code)) {
    return new ToolError(
      "blocked",
      `Gemini hat die Anfrage blockiert (Grund: ${code}). Das ist ein Safety- oder Richtlinien-Block. ` +
        "Formuliere den Prompt anders (z. B. ohne reale Personen, Marken oder Gewalt) und versuche es erneut.",
    );
  }
  if (code === "no_image") {
    return new ToolError("no_image", "Gemini hat kein Bild erzeugt. Formuliere den Prompt klarer, z. B. mit 'Erzeuge ein Bild von …'.");
  }
  if (status === 401 || code === "authentication" || /api key not valid|api_key_invalid|invalid api key/i.test(message)) {
    return new ToolError("invalid_key", "Der GEMINI_API_KEY ist ungültig oder abgelaufen. Prüfe den Key in Google AI Studio.");
  }
  if (status === 402 || code === "payment_required") {
    return new ToolError("payment_required", "Das Prepay-Guthaben des Google-AI-Studio-Projekts ist leer. Bitte Guthaben aufladen.");
  }
  if (code === "quota_exceeded" || ((status === 429 || code === "resource_exhausted") && /per ?day|daily/i.test(message))) {
    return new ToolError("quota_exceeded", `Tageskontingent der Gemini API erschöpft. Warte bis zum Reset oder erhöhe die Quota. (${short})`);
  }
  if (status === 429 || code === "rate_limit_exceeded" || code === "too_many_requests" || code === "resource_exhausted") {
    return new ToolError("rate_limit", `Rate Limit der Gemini API erreicht. Warte etwa eine Minute und versuche es erneut. (${short})`);
  }
  if (status === 403 || code === "permission_denied" || code === "failed_precondition") {
    return new ToolError(
      "permission_denied",
      "Zugriff verweigert. Häufigste Ursache: Im Google-AI-Studio-Projekt ist kein Billing aktiv. " +
        `Bild-Modelle und Google-Search-Grounding haben keinen Free Tier. (${short})`,
    );
  }
  if (status === 404 || code === "model_not_found" || code === "not_found") {
    return new ToolError("model_not_found", `Modell oder Ressource nicht gefunden. Prüfe den Modellnamen. (${short})`);
  }
  if (status === 503 || status === 500 || code === "service_unavailable" || code === "api_error" || code === "internal") {
    return new ToolError("unavailable", `Die Gemini API ist gerade überlastet oder gestört. Später erneut versuchen. (${short})`);
  }
  if (status === 504 || code === "deadline_exceeded") {
    return new ToolError("timeout", `Zeitüberschreitung bei der Gemini API. (${short})`);
  }
  if (/connection|fetch failed|econn|enotfound|etimedout/i.test(`${name} ${message} ${cause}`)) {
    return new ToolError(
      "network",
      `Keine Verbindung zur Gemini API (${short}). Hinter einem HTTPS-Proxy: NODE_USE_ENV_PROXY=1 setzen (Node >= 22.21).`,
    );
  }
  return new ToolError(code ?? "api_error", `Gemini-API-Fehler${status ? ` ${status}` : ""}: ${short}`);
}

const RETRYABLE = new Set(["rate_limit", "unavailable", "network"]);

/** Run fn, retry twice on rate limits and server errors (2 s, then 8 s). */
export async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  const delays = [2000, 8000];
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const te = toToolError(err);
      if (!RETRYABLE.has(te.code) || attempt >= delays.length) throw te;
      process.stderr.write(`[gemini-tools] ${te.code}, retry in ${delays[attempt] / 1000}s\n`);
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }
}

/**
 * Throw a ToolError when an interaction ended without a usable result
 * (failed status, a safety block in errors[], or an error on a step).
 */
export function assertInteractionOk(interaction: any, hasOutput: boolean): void {
  const errors: Array<{ code?: unknown; message?: unknown }> = [...(interaction?.errors ?? [])];
  for (const step of interaction?.steps ?? []) {
    if (step?.error) errors.push({ code: step.error.code, message: step.error.message });
  }
  const status: string = interaction?.status ?? "";
  const bad = ["failed", "cancelled", "incomplete", "budget_exceeded"].includes(status);
  if (!bad && (errors.length === 0 || hasOutput)) return;
  const first = errors.find((e) => typeof e.code === "string" && BLOCK_CODES.has(String(e.code).toLowerCase())) ?? errors[0];
  if (first) {
    throw toToolError({ error: { code: typeof first.code === "string" ? first.code : undefined, message: String(first.message ?? status) } });
  }
  if (bad) throw new ToolError(status, `Die Gemini-Anfrage endete mit Status "${status}".`);
}
