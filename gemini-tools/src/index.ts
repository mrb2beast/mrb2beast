#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { ASPECT_RATIOS, config, IMAGE_SIZES } from "./config.js";
import { takeBudget, toToolError } from "./gemini.js";
import { editImage, generateImage, type ImageResult } from "./image.js";
import { researchDeep, researchQuick, researchResult } from "./research.js";

const server = new McpServer({ name: "gemini-tools", version: "0.1.0" });

type ToolResult = { content: Array<{ type: "text"; text: string }>; isError?: boolean };

const ok = (text: string): ToolResult => ({ content: [{ type: "text", text }] });

async function guarded(run: () => Promise<string>): Promise<ToolResult> {
  try {
    return ok(await run());
  } catch (err) {
    const te = toToolError(err);
    return { content: [{ type: "text", text: `Fehler (${te.code}): ${te.message}` }], isError: true };
  }
}

function describeImage(r: ImageResult, verb: string): string {
  return [
    `${verb}: ${r.path}`,
    `Modell: ${r.model} · ${r.mimeType} · ${(r.bytes / 1024).toFixed(0)} KB · ${r.seconds.toFixed(1)} s`,
    r.text ? `Hinweis des Modells: ${r.text.slice(0, 500)}` : undefined,
    "Zum Ansehen die Datei mit dem Read-Tool öffnen. Alle Gemini-Bilder tragen ein unsichtbares SynthID-Wasserzeichen.",
  ]
    .filter(Boolean)
    .join("\n");
}

server.registerTool(
  "generate_image",
  {
    title: "Gemini: Bild erzeugen",
    description:
      `Erzeugt ein Bild mit Gemini Nano Banana (${config.imageModel}) und speichert es lokal als PNG. Gibt den Dateipfad zurück. ` +
      "Für Social-Media-Posts, Mockups, Illustrationen. Ein Bild pro Aufruf (ca. 0,03 USD bei 1K, 0,11 USD bei 4K). " +
      "Keine Serien von Aufrufen ohne Zustimmung des Nutzers.",
    inputSchema: {
      prompt: z.string().min(3).describe("Bildbeschreibung. Konkret: Motiv, Stil, Licht, Komposition, Text im Bild in Anführungszeichen."),
      aspect_ratio: z.enum(ASPECT_RATIOS).optional().describe("Seitenverhältnis, z. B. 1:1 (Feed), 4:5 (Instagram), 9:16 (Story), 16:9 (Header). Standard 1:1."),
      image_size: z.enum(IMAGE_SIZES).optional().describe("Auflösung. Standard 1K. 2K/4K kosten mehr."),
      output_dir: z.string().optional().describe(`Zielordner. Standard: ${config.outputDir}`),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  },
  async (args) =>
    guarded(async () => {
      takeBudget("call");
      return describeImage(await generateImage(args), "Bild gespeichert");
    }),
);

server.registerTool(
  "edit_image",
  {
    title: "Gemini: Bild bearbeiten",
    description:
      `Bearbeitet ein vorhandenes Bild mit Gemini Nano Banana (${config.imageModel}) nach einer Anweisung in Worten ` +
      "(Elemente hinzufügen/entfernen, Stil, Farben, Text). Das Original bleibt unverändert; die neue Version wird daneben gespeichert. " +
      "Achtung: Das Bild wird an Google gesendet. Nur Bilder nutzen, an denen der Nutzer die Rechte hat.",
    inputSchema: {
      image_path: z.string().min(1).describe("Pfad zum Bild (PNG, JPEG, WebP, HEIC)."),
      instruction: z.string().min(3).describe("Was geändert werden soll. Sag auch, was gleich bleiben muss."),
      output_dir: z.string().optional().describe("Zielordner. Standard: Ordner des Originals."),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  },
  async (args) =>
    guarded(async () => {
      takeBudget("call");
      return describeImage(await editImage(args), "Neue Version gespeichert");
    }),
);

server.registerTool(
  "research",
  {
    title: "Gemini: Web-Recherche",
    description:
      "Web-Recherche mit Gemini und Google Search. Gibt eine Markdown-Zusammenfassung mit Quellen-URLs zurück. " +
      `depth="quick": ein Call mit Google-Search-Grounding (${config.researchModel}), Sekunden, wenige Cent. ` +
      `depth="deep": Gemini Deep Research Agent (${config.deepAgent}), läuft 5–20 Minuten, kostet ca. 1–3 USD pro Aufruf. ` +
      "Vor deep IMMER den Nutzer fragen. Für Fakten, Marktdaten, Wettbewerber; Quellen in der Antwort an den Nutzer nennen.",
    inputSchema: {
      question: z.string().min(5).describe("Die Frage, mit Kontext (Markt, Region, Zeitraum)."),
      depth: z.enum(["quick", "deep"]).default("quick").describe("quick (Standard) oder deep (teuer, nur nach Zustimmung)."),
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  async ({ question, depth }, extra) =>
    guarded(async () => {
      if (depth !== "deep") {
        takeBudget("call");
        return researchQuick(question);
      }
      takeBudget("deep");
      const token = extra._meta?.progressToken;
      return researchDeep(question, async (elapsed, message) => {
        if (token === undefined) return;
        await extra
          .sendNotification({
            method: "notifications/progress",
            params: { progressToken: token, progress: elapsed, total: config.deepMaxWaitSeconds, message },
          })
          .catch(() => undefined);
      });
    }),
);

server.registerTool(
  "research_result",
  {
    title: "Gemini: Deep-Research-Ergebnis abholen",
    description:
      "Holt den Bericht einer Deep-Research-Recherche, die beim Ende von research(depth=deep) noch lief. Braucht die Interaction-ID. Startet keine neue Recherche.",
    inputSchema: {
      interaction_id: z.string().min(5).describe("Interaction-ID aus der research-Antwort."),
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  async ({ interaction_id }) => guarded(() => researchResult(interaction_id)),
);

await server.connect(new StdioServerTransport());
process.stderr.write(
  `[gemini-tools] ready · image=${config.imageModel} · research=${config.researchModel} · deep=${config.deepAgent} (${config.deepMode})` +
    ` · key=${config.apiKey() ? "set" : "MISSING"} · out=${config.outputDir}\n`,
);
