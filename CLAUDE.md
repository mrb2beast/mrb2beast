# CLAUDE.md

## Gemini tools (MCP server `gemini-tools`)

Setup and details: [gemini-tools/README.md](gemini-tools/README.md).

When to use them:

- **Images** for social posts, mockups, thumbnails and illustrations: use `generate_image`. To change an existing image, use `edit_image`. Open the result with Read and check it before you show it to the user.
- **Facts, market data, prices, competitors, recent events**: use `research` with `depth: "quick"`. Give the source URLs from the result in your answer, and give each number with its date.
- **`depth: "deep"`** costs about USD 1–3 per call and runs 5–20 minutes. Ask the user before each deep call. If it is still running when the tool returns, get the report later with `research_result`.

Rules:

- Do not make a series of calls (more than 3 image or research calls for one request) before the user agrees.
- If a tool returns an error, tell the user the error text. Do not send a blocked (safety) prompt again with the same text.
- Do not use these tools for tasks that do not need them, for example code questions that the repository answers.
- Never write the API key into code, logs, commit messages or chat. It is only in `gemini-tools/.env` (ignored by git) or in the `GEMINI_API_KEY` environment variable.
