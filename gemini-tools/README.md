# gemini-tools

A small MCP server that gives Claude Code three Gemini capabilities:

| Tool | What it does |
|---|---|
| `generate_image(prompt, aspect_ratio?, image_size?, output_dir?)` | Makes an image with Nano Banana and saves it as PNG. Returns the file path. |
| `edit_image(image_path, instruction, output_dir?)` | Changes an existing image from an instruction. Saves a new version next to the original. The original stays as it is. |
| `research(question, depth)` | `quick`: one Gemini call with Google Search grounding. `deep`: the Gemini Deep Research agent. Returns Markdown with source URLs. |
| `research_result(interaction_id)` | Gets a deep report that was still running when `research` returned. Starts no new research. |

It uses the official Google GenAI SDK (`@google/genai`) and the Gemini API with a key from Google AI Studio. A Google AI Pro subscription does not include API access, so you need a separate API key.

## Why a custom server

Status 2026-11-28:

- Google has an official **Gemini Docs MCP server** (`https://gemini-api-docs-mcp.dev`). It only searches the documentation. It does not make images or run research.
- Google's official **genmedia MCP servers** (`vertex-ai-creative-studio/experiments/mcp-genmedia`) need a Google Cloud project with Vertex AI. They do not work with an AI Studio key.
- The best maintained community server, `@houtini/gemini-mcp` (v2.10.1, 2026-10-24), has 14 tools. Its "deep research" is a series of grounded calls, not the Deep Research agent. Its default image model is Nano Banana Pro, not Nano Banana 2.1.

This server has only the tools above, logs the model of each call, and has hard call limits in code.

## Models

From the official docs (ai.google.dev, now served from aistudio.google.com/docs), checked 2026-11-28:

| Use | Default | Other options |
|---|---|---|
| Image generation and editing | `gemini-nano-banana-2.1` (Nano Banana 2.1) | `gemini-3.1-flash-image` (Nano Banana 2), `gemini-3.1-flash-lite-image` (2 Lite, cheapest), `gemini-3-pro-image` (Nano Banana Pro, best text rendering) |
| Quick research with Google Search | `gemini-4-hydrogen` | `gemini-4-neon`, `gemini-4-argon`, `gemini-3.8-flash` |
| Deep research | agent `deep-research-preview-04-2026` | `deep-research-max-preview-04-2026` (more thorough, about USD 3–7 per task) |

All calls use the Interactions API (`client.interactions.create`), which the docs now use for all examples. The Deep Research agent is only available through the Interactions API and is in preview.

Sources: [Models](https://aistudio.google.com/docs/models), [Nano Banana image generation](https://aistudio.google.com/docs/image-generation), [Grounding with Google Search](https://aistudio.google.com/docs/google-search), [Deep Research agent](https://aistudio.google.com/docs/deep-research), [Pricing](https://aistudio.google.com/docs/pricing).

## Costs

Paid tier prices from the pricing page, 2026-11-28. Check the page before you rely on them.

| Call | Approximate cost |
|---|---|
| `generate_image` / `edit_image`, Nano Banana 2.1 | USD 0.034 (1K), 0.050 (2K), 0.113 (4K) per image, plus input tokens |
| `research` quick | Tokens (USD 1.50 / 7.50 per 1M in/out) plus Google Search: 5,000 free queries per month, then USD 14 per 1,000 queries |
| `research` deep | About USD 1–3 per task (about 80 search queries) |

The image models and Google Search grounding have **no free tier**. Your AI Studio project needs billing (a paid tier key).

### Limits in code

- One image per call. There is no batch parameter.
- At most 20 tool calls (`GEMINI_TOOLS_MAX_CALLS`) and 2 deep calls (`GEMINI_TOOLS_MAX_DEEP`) per server process. After that the tool returns an error and tells Claude to ask you. Restart the server (`/mcp` in Claude Code) to reset the counters.
- The rule in [`../CLAUDE.md`](../CLAUDE.md) tells Claude to ask before each deep call and before a series of calls.
- Claude Code asks for permission before each MCP tool call, unless you allow the tool in your settings. Do not allow `research` if you want a prompt for each deep call.

## Setup

Requirements: Node.js 22 or later.

1. Get an API key in [Google AI Studio](https://aistudio.google.com/apikey). Turn on billing for its project.
2. Install and build:

   ```bash
   cd gemini-tools
   npm install
   npm run build
   ```

3. Put the key into `gemini-tools/.env` (this file is in `.gitignore`):

   ```bash
   cp .env.example .env
   # then edit .env: GEMINI_API_KEY=...
   ```

   The server reads only `GEMINI_*` values from this file. A `GEMINI_API_KEY` in the environment wins over the file.

4. Check the build without a key or cost:

   ```bash
   npm run smoke -- list
   ```

## Register in Claude Code

### In this repository (project scope)

The repository root has a [`.mcp.json`](../.mcp.json):

```json
{
  "mcpServers": {
    "gemini-tools": {
      "type": "stdio",
      "command": "node",
      "args": ["${CLAUDE_PROJECT_DIR:-.}/gemini-tools/dist/index.js"],
      "env": { "GEMINI_API_KEY": "${GEMINI_API_KEY:-}" }
    }
  }
}
```

Start `claude` in the repository root and approve the server once. Check it with `/mcp`.

### In all projects (user scope)

This changes your global Claude Code configuration (`~/.claude.json`):

```bash
claude mcp add --scope user gemini-tools -- node /ABSOLUTE/PATH/TO/gemini-tools/dist/index.js
```

The key then comes from `gemini-tools/.env`. Images go to `gemini-output/` in the directory where you started `claude`, unless you set `GEMINI_OUTPUT_DIR` or pass `output_dir`.

To use the rule from `CLAUDE.md` in all projects, copy its "Gemini tools" section into `~/.claude/CLAUDE.md`.

## Configuration

All values are optional, except the key.

| Variable | Default | Meaning |
|---|---|---|
| `GEMINI_API_KEY` | none | AI Studio API key |
| `GEMINI_IMAGE_MODEL` | `gemini-nano-banana-2.1` | Model for `generate_image` and `edit_image` |
| `GEMINI_RESEARCH_MODEL` | `gemini-4-hydrogen` | Model for quick research and the multi-step fallback |
| `GEMINI_DEEP_RESEARCH_AGENT` | `deep-research-preview-04-2026` | Agent for deep research |
| `GEMINI_DEEP_MODE` | `agent` | `multistep` uses grounded sub-questions plus a synthesis call instead of the agent (cheaper, less thorough) |
| `GEMINI_DEEP_MAX_WAIT_SECONDS` | `1500` | How long `research` waits for the agent. After that it returns the interaction ID for `research_result`. |
| `GEMINI_OUTPUT_DIR` | `./gemini-output` | Default folder for new images |
| `GEMINI_TOOLS_MAX_CALLS` | `20` | Tool calls per server process |
| `GEMINI_TOOLS_MAX_DEEP` | `2` | Deep research calls per server process |
| `GEMINI_TOOLS_LOG_FILE` | `gemini-tools/logs/calls.jsonl` | Call log |
| `GEMINI_TOOLS_ENV_FILE` | `gemini-tools/.env` | Other location for the `.env` file |

## How deep research works

1. `research(depth: "deep")` starts the agent in the background (`background: true`, `store: true`).
2. The server polls every 15 seconds and sends MCP progress messages.
3. When the report is complete, the tool returns it. The agent writes its own source list.
4. If the report is not complete after `GEMINI_DEEP_MAX_WAIT_SECONDS`, the tool returns the interaction ID. Call `research_result` with it later.
5. If the API does not know the agent (for example after Google renames it), the server falls back to multi-step grounding: 3–4 sub-questions, one grounded call for each, one synthesis call. The result says which mode ran.

## Logs

Each API call writes one JSON line to `logs/calls.jsonl` (ignored by git) and one line to stderr:

```json
{"ts":"2026-11-28T12:00:00.000Z","tool":"generate_image","model":"gemini-nano-banana-2.1","ok":true,"ms":8200,"detail":"/path/to/image.png","usage":{...}}
```

The log has no prompts and no keys. Each tool result also names the model.

## Errors

The tools return a short message with a code. Claude shows it to you.

| Code | Cause | What to do |
|---|---|---|
| `missing_key` | No `GEMINI_API_KEY` | Put the key into `.env`, restart the server |
| `invalid_key` | Key not valid | Make a new key in AI Studio |
| `permission_denied` | Mostly: no billing on the project | Turn on billing; images and grounding have no free tier |
| `payment_required` | Prepay balance is empty | Add credits |
| `rate_limit` | Too many requests per minute | The server retries twice (2 s, 8 s), then reports it. Wait a minute. |
| `quota_exceeded` | Daily quota used up | Wait for the reset or ask for more quota |
| `blocked` | Safety or policy block (for example `image_safety`) | Change the prompt |
| `no_image` | The model returned text but no image | Make the prompt more explicit |
| `model_not_found` | Model name is wrong or retired | Set a current model in `.env` |
| `budget` | Call limit of this server process reached | Ask the user, then restart the server |
| `network` | No connection | Behind an HTTPS proxy, set `NODE_USE_ENV_PROXY=1` (Node 22.21 or later) |

## Test

Status 2026-11-28: offline checks passed (build, tool list over MCP, `missing_key`, `invalid_key` against the real API, error mapping for rate limit, quota, billing, model and safety cases). Live calls with a paid key are not done yet.

`scripts/smoke.mjs` starts the server over stdio, like Claude Code does, and calls one tool:

```bash
npm run smoke -- list
npm run smoke -- image "A flat illustration of a rocket made of sticky notes" 1:1
npm run smoke -- edit gemini-output/<file>.png "Make the background dark blue. Keep everything else."
npm run smoke -- quick "What does Gemini API Search grounding cost per 1,000 queries?"
npm run smoke -- deep "..."     # costs about USD 1-3
```
