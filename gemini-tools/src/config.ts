import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";

/** Directory that holds package.json (one level above dist/ or src/). */
export const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/**
 * Load GEMINI_* values from a .env file. Values already set in the
 * environment win. Only GEMINI_* keys are read, so a .env file can not
 * change other process settings.
 */
function loadDotEnv(file: string): void {
  if (!existsSync(file)) return;
  const parsed = parseEnv(readFileSync(file, "utf8"));
  for (const [key, value] of Object.entries(parsed)) {
    if (!key.startsWith("GEMINI_")) continue;
    if (!process.env[key]) process.env[key] = value;
  }
}

loadDotEnv(process.env.GEMINI_TOOLS_ENV_FILE ?? path.join(PACKAGE_ROOT, ".env"));

function str(name: string, fallback: string): string {
  const v = process.env[name]?.trim();
  return v ? v : fallback;
}

function int(name: string, fallback: number): number {
  const v = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(v) && v >= 0 ? v : fallback;
}

export const config = {
  apiKey: (): string => process.env.GEMINI_API_KEY?.trim() ?? "",
  imageModel: str("GEMINI_IMAGE_MODEL", "gemini-nano-banana-2.1"),
  researchModel: str("GEMINI_RESEARCH_MODEL", "gemini-4-hydrogen"),
  deepAgent: str("GEMINI_DEEP_RESEARCH_AGENT", "deep-research-preview-04-2026"),
  deepMode: str("GEMINI_DEEP_MODE", "agent") === "multistep" ? "multistep" : "agent",
  outputDir: path.resolve(str("GEMINI_OUTPUT_DIR", "gemini-output")),
  logFile: path.resolve(str("GEMINI_TOOLS_LOG_FILE", path.join(PACKAGE_ROOT, "logs", "calls.jsonl"))),
  maxCalls: int("GEMINI_TOOLS_MAX_CALLS", 20),
  maxDeep: int("GEMINI_TOOLS_MAX_DEEP", 2),
  deepMaxWaitSeconds: int("GEMINI_DEEP_MAX_WAIT_SECONDS", 1500),
} as const;

/** Aspect ratios the Nano Banana 2.x models accept (docs, 2026-11). */
export const ASPECT_RATIOS = [
  "1:1", "2:3", "3:2", "3:4", "4:3", "4:5", "5:4", "9:16", "16:9", "21:9",
  "1:4", "4:1", "1:8", "8:1",
] as const;

export const IMAGE_SIZES = ["512", "1K", "2K", "4K"] as const;
