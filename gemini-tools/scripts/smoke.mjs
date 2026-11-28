#!/usr/bin/env node
// Starts the built server over stdio, like Claude Code does, and calls one tool.
// Usage:
//   node scripts/smoke.mjs list
//   node scripts/smoke.mjs image "<prompt>" [aspect_ratio]
//   node scripts/smoke.mjs edit <image_path> "<instruction>"
//   node scripts/smoke.mjs quick "<question>"
//   node scripts/smoke.mjs deep "<question>"      (costs about 1-3 USD)
//   node scripts/smoke.mjs result <interaction_id>
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [mode = "list", a, b] = process.argv.slice(2);

const transport = new StdioClientTransport({
  command: process.execPath,
  args: [path.join(root, "dist", "index.js")],
  env: { ...process.env },
  stderr: "inherit",
});
const client = new Client({ name: "smoke", version: "0.0.0" });
await client.connect(transport);

const calls = {
  image: () => ({ name: "generate_image", arguments: { prompt: a, ...(b ? { aspect_ratio: b } : {}) } }),
  edit: () => ({ name: "edit_image", arguments: { image_path: a, instruction: b } }),
  quick: () => ({ name: "research", arguments: { question: a, depth: "quick" } }),
  deep: () => ({ name: "research", arguments: { question: a, depth: "deep" } }),
  result: () => ({ name: "research_result", arguments: { interaction_id: a } }),
};

try {
  if (mode === "list") {
    const { tools } = await client.listTools();
    for (const t of tools) console.log(`- ${t.name}: ${Object.keys(t.inputSchema.properties ?? {}).join(", ")}`);
  } else if (calls[mode]) {
    const started = Date.now();
    const res = await client.callTool(calls[mode](), undefined, {
      timeout: 40 * 60 * 1000,
      resetTimeoutOnProgress: true,
      onprogress: (p) => process.stderr.write(`[progress] ${p.message ?? p.progress}\n`),
    });
    console.log(res.content.map((c) => c.text ?? `[${c.type}]`).join("\n"));
    console.log(`\n(isError=${Boolean(res.isError)}, ${((Date.now() - started) / 1000).toFixed(1)} s)`);
  } else {
    console.error(`unknown mode: ${mode}`);
    process.exitCode = 2;
  }
} finally {
  await client.close();
}
