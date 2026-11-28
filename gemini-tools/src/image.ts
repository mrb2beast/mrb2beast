import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { config } from "./config.js";
import { assertInteractionOk, getClient, logCall, ToolError, toToolError, withRetry } from "./gemini.js";

const INPUT_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".heic": "image/heic",
  ".heif": "image/heif",
};

const EXT_FOR_MIME: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
};

/** Inline request data must stay well below the 20 MB request limit. */
const MAX_INPUT_BYTES = 15 * 1024 * 1024;

export interface ImageResult {
  path: string;
  model: string;
  mimeType: string;
  bytes: number;
  text?: string;
  seconds: number;
}

function stamp(): string {
  return new Date().toISOString().replace(/[-:]/g, "").replace("T", "-").slice(0, 15);
}

function slug(text: string, max = 40): string {
  const s = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
  return s || "image";
}

function uniquePath(dir: string, base: string, ext: string): string {
  let candidate = path.join(dir, base + ext);
  for (let i = 2; existsSync(candidate); i++) candidate = path.join(dir, `${base}-${i}${ext}`);
  return candidate;
}

async function runImageInteraction(
  tool: string,
  input: unknown,
  responseFormat: Record<string, unknown>,
  target: { dir: string; base: string },
): Promise<ImageResult> {
  const model = config.imageModel;
  const started = Date.now();
  try {
    const ai = getClient();
    const interaction: any = await withRetry(() =>
      ai.interactions.create({ model, input: input as any, response_format: responseFormat as any, store: false }),
    );
    const image = interaction.output_image;
    assertInteractionOk(interaction, Boolean(image?.data));
    if (!image?.data) {
      const said = interaction.output_text ? ` Antwort des Modells: "${String(interaction.output_text).slice(0, 300)}"` : "";
      throw new ToolError("no_image", `Gemini hat kein Bild zurückgegeben.${said}`);
    }
    const mimeType: string = image.mime_type ?? "image/png";
    const buffer = Buffer.from(image.data, "base64");
    mkdirSync(target.dir, { recursive: true });
    const file = uniquePath(target.dir, target.base, EXT_FOR_MIME[mimeType] ?? ".png");
    writeFileSync(file, buffer);
    const ms = Date.now() - started;
    logCall({ tool, model, ok: true, ms, detail: file, usage: interaction.usage });
    return {
      path: file,
      model,
      mimeType,
      bytes: buffer.length,
      text: interaction.output_text || undefined,
      seconds: ms / 1000,
    };
  } catch (err) {
    const te = toToolError(err);
    logCall({ tool, model, ok: false, ms: Date.now() - started, detail: te.code });
    throw te;
  }
}

export async function generateImage(args: {
  prompt: string;
  aspect_ratio?: string;
  image_size?: string;
  output_dir?: string;
}): Promise<ImageResult> {
  const responseFormat: Record<string, unknown> = { type: "image", mime_type: "image/png" };
  if (args.aspect_ratio) responseFormat.aspect_ratio = args.aspect_ratio;
  if (args.image_size) responseFormat.image_size = args.image_size;
  const dir = args.output_dir ? path.resolve(args.output_dir) : config.outputDir;
  return runImageInteraction("generate_image", args.prompt, responseFormat, {
    dir,
    base: `${stamp()}-${slug(args.prompt)}`,
  });
}

export async function editImage(args: {
  image_path: string;
  instruction: string;
  output_dir?: string;
}): Promise<ImageResult> {
  const source = path.resolve(args.image_path);
  if (!existsSync(source) || !statSync(source).isFile()) {
    throw new ToolError("file_not_found", `Bilddatei nicht gefunden: ${source}`);
  }
  const ext = path.extname(source).toLowerCase();
  const mime = INPUT_MIME[ext];
  if (!mime) {
    throw new ToolError("unsupported_file", `Dateityp ${ext || "(ohne Endung)"} wird nicht unterstützt. Erlaubt: ${Object.keys(INPUT_MIME).join(", ")}`);
  }
  const size = statSync(source).size;
  if (size > MAX_INPUT_BYTES) {
    throw new ToolError("file_too_large", `Bild ist ${(size / 1048576).toFixed(1)} MB groß, erlaubt sind maximal 15 MB.`);
  }
  const data = readFileSync(source).toString("base64");
  const input = [
    { type: "text", text: args.instruction },
    { type: "image", mime_type: mime, data },
  ];
  const dir = args.output_dir ? path.resolve(args.output_dir) : path.dirname(source);
  // The original file is never overwritten: each edit is a new version.
  return runImageInteraction("edit_image", input, { type: "image", mime_type: "image/png" }, {
    dir,
    base: `${path.basename(source, ext)}-edit-${stamp()}`,
  });
}
