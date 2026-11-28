---
title: "The 10 Best Claude SEO Skills on GitHub (2026): SEO, GEO and AEO"
slug: claude-code-seo-repos
description: "The 10 best Claude SEO skills and open-source SEO, GEO and AEO repos for Claude Code, checked on 2026-11-28: what each one does, how to install it safely, one real user review each, and one prompt that installs all 10."
date: 2026-11-28
keyword: claude seo skills
---

# The 10 Best Claude SEO Skills on GitHub (2026)

**Short answer:** For a full SEO and GEO audit inside Claude Code, install [claude-seo](https://github.com/AgriciDaniel/claude-seo). For your real Search Console data, add [mcp-gsc](https://github.com/AminForou/mcp-gsc). The other eight below cover content, AI visibility and keyword data. And whatever you install: read it first, star it if you keep it, credit it if you build on it.

Checked on 2026-11-28. Star counts change daily.

| # | Repo | What it's for | Stars | License |
|---|---|---|---|---|
| 1 | [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | Full site audit | 32,949 | MIT |
| 2 | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | SEO, AI SEO and schema skills inside a big marketing library | 63,091 | MIT |
| 3 | [every-app/open-seo](https://github.com/every-app/open-seo) | Keyword research, rank tracking, backlinks, audits, with an MCP | 29,134 | MIT |
| 4 | [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | Can AI search quote you? | 11,899 | MIT |
| 5 | [AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc) | Search Console queries, clicks, indexing, sitemaps | 2,307 | MIT |
| 6 | [TheCraigHewitt/seomachine](https://github.com/TheCraigHewitt/seomachine) | Research, write and optimize blog articles | 7,646 | MIT |
| 7 | [AgriciDaniel/claude-blog](https://github.com/AgriciDaniel/claude-blog) | Blog posts with current sources | 2,874 | MIT |
| 8 | [mrb2beast/ai-visibility](https://github.com/mrb2beast/ai-visibility) | AI visibility check with a cost cap | 0 | MIT |
| 9 | [dataforseo/mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript) | Keyword, SERP and backlink data in Claude | 262 | Apache-2.0 |
| 10 | [Auriti-Labs/geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill) | GEO audit as CLI, MCP or skill | 1,406 | MIT |

Want all 25 and a prompt that installs them? [Get the newsletter](https://mrb2beast.com/newsletter) (free, twice a week).

## How I picked them

I ran 28 GitHub searches on 2026-11-28 (`claude code seo`, `seo mcp server`, `generative engine optimization`, `answer engine optimization`, `llms.txt` and more). That gave 474 different repositories. I read the README of the 45 best candidates and checked:

1. **Does it run in Claude Code?** As a plugin, a skill or an MCP server.
2. **Is SEO, GEO or AEO the core?** Big marketing collections rank lower, even with more stars.
3. **Is it maintained?** A commit in the last 60 days.
4. **Is there a license file?** No license means you may look at the code, but you are not allowed to reuse it. Those repos are out.
5. **How does it install?** A plugin marketplace or a package beats `curl | bash`. If your data goes through someone else's server, I say so.
6. **Did a real person use it?** I looked for independent reviews on Reddit, Hacker News, blogs and GitHub issues. Not the author, not affiliate lists.

Stars count, but they don't decide. Number 2 has almost twice the stars of number 1.

**Disclosure:** Number 8 is my own repo. It has 0 stars and is one day old. By the rules above it would not make the top 10. I put it there because it's my list and I want you to know it exists, and I'm telling you so you can skip it.

## Read it, star it, credit it

Every repo below is free because someone gave their weekends to it. "Free" comes with three lines of small print:

- **Read it before you run it.** A skill runs in your terminal, on your files, sometimes with your API keys.
- **Star it if you use it.** One click. It's how maintainers know the work matters, and how the next person finds it.
- **Credit it if you build on it.** All ten repos here use MIT or Apache 2.0. MIT says: "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software." If you copy a skill into your course, your agency template or your paid community and delete that notice, you break the license.

Good example: [Agentic-SEO-Skill](https://github.com/Bhanunamikaze/Agentic-SEO-Skill) writes in its README, "This project was originally inspired by claude-seo by AgriciDaniel." One sentence. Costs nothing.

## 1. claude-seo: the full SEO and GEO audit

[github.com/AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) · 32,949 stars · MIT · last push 2026-11-26

Give it a URL and it runs a full audit in about 10 to 15 minutes: technical SEO, Core Web Vitals, E-E-A-T, Schema.org, local and e-commerce SEO, and how likely AI Overviews, ChatGPT, Perplexity and Gemini are to cite your pages. It's built from 29 sub-skills and 20 specialist agents, and the result is an action plan sorted by impact, not a pile of warnings.

**For:** anyone who owns a website and wants one command that tells them what to fix first.

```bash
/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@agricidaniel-claude-seo
```

**What I checked:** MIT. Installs from the Claude Code plugin marketplace, no shell script needed. Last push 2026-11-26. The project's own site was audited with it from day one (their claim: 10.8K Search Console clicks in the first 12 weeks).

**What a user says:** Mixed, and that is the honest picture. A marketer on Reddit: "Incredible free tool, my org uses webflow and I can now get Claude to run the audits, give me an action plan" ([u/Benharris249, r/digital_marketing, 2026-09-07](https://www.reddit.com/r/digital_marketing/comments/1w9pkna/what_is_the_best_ai_seo_toolagent_out_there_in/p8fcf7j/)). An SEO agency that planted thin test pages on its own site: "It had completely missed the thin service pages that I put out for a test" ([Daniel Foley Carter, Assertive Media, 2026-05-24](https://www.assertive-media.co.uk/blog/i-tested-claude-seo-agents-so-you-don-t-have-to)). And a heads-up with 269 upvotes on [r/ClaudeAI (2026-07-16)](https://www.reddit.com/r/ClaudeAI/comments/1uyfssp/psa_claudeseo_115k_star_claude_code_seo_skill/): after major deliverables the skill appends a footer that links to the maintainer's Skool community. I checked on 2026-11-28, it is still in `skills/seo/SKILL.md`. It's visible, not hidden. Just read the report before it goes to a client.

⭐ [Star claude-seo](https://github.com/AgriciDaniel/claude-seo) · 👤 [Follow AgriciDaniel](https://github.com/AgriciDaniel)

## 2. marketingskills: install the SEO shelf, not the whole shop

[github.com/coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) · 63,091 stars · MIT · last push 2026-11-26

The most-starred repo in this list. It's a full marketing library: CRO, copywriting, ads, emails, launches. The SEO shelf is `seo-audit`, `ai-seo`, `schema`, `site-architecture` and `programmatic-seo`. All skills read one shared `product-marketing` context first, so the advice fits your product.

**For:** founders and marketers who want SEO next to copy and conversion work. Install only the skills you need.

```bash
npx skills add coreyhaines31/marketingskills --skill product-marketing seo-audit ai-seo schema site-architecture
```

**What I checked:** MIT. Last push 2026-11-26. Paid partners fund the work and the README says so at the top, which is how disclosure should look. Rank 2 and not 1 because SEO is one part of it, not the core.

**What a user says:** "It works okay." And: "If you let it AI write it from scratch, most probably you will get AI slop text, which is bad for your marketing." ([u/The_Mr_Suit, r/claudeskills, 2026-07-27](https://www.reddit.com/r/claudeskills/comments/1v7su7e/how_is_your_claude_skills_for_seo_working/p05r0zf/)). On the seo-audit skill: "It came up with some decent feedback like have faq pages, standard author info for blogs, need to add user reviews" ([u/cwakare, r/SEO, 2026-06-28](https://www.reddit.com/r/SEO/comments/1uhha4a/apparently_my_site_has_no_seo_at_all/ou8ra2p/)).

⭐ [Star marketingskills](https://github.com/coreyhaines31/marketingskills) · 👤 [Follow coreyhaines31](https://github.com/coreyhaines31)

## 3. OpenSEO: the open-source Semrush and Ahrefs alternative

[github.com/every-app/open-seo](https://github.com/every-app/open-seo) · 29,134 stars · MIT · last push 2026-11-23

An SEO tool with keyword research, rank tracking, competitor insights, backlinks, site audits and AI visibility, and an MCP server so Claude Code can use all of it. You bring your own DataForSEO key and pay per request, or you pay 10 USD a month for the hosted version.

**For:** people who want Semrush-style data without a monthly seat, and who are fine setting up a DataForSEO account.

```bash
# Hosted: sign up at openseo.so, then follow openseo.so/docs/mcp
# Self-hosted: see the README (EveryApp on Cloudflare, plus your DataForSEO key)
```

**What I checked:** MIT. Last push 2026-11-23. Needs a DataForSEO API key (paid per request). If it replaces a tool you paid for every month, the 10 USD hosted plan, or at least a star, is the cheapest thank-you in SEO.

**What a user says:** "it's been a game changer for me. Super cheap. You just pay for data you want to look up." ([u/AdSquare4068, r/linkbuilding, 2026-10-02](https://www.reddit.com/r/linkbuilding/comments/1wn676s/my_site_earns_less_than_the_big_seo_suites_cost/pdgzu52/)). The other side: a paying customer of the hosted plan complained about "Credit feature where you are not made informed or have any usage metric to plan your queries/research." ([GitHub issue #234, 2026-08-18](https://github.com/every-app/open-seo/issues/234)). The maintainer answered on 2026-10-14 that clearer credit messages and a confirmation step were added.

⭐ [Star open-seo](https://github.com/every-app/open-seo) · 👤 [Follow every-app](https://github.com/every-app)

## 4. geo-seo-claude: GEO first, SEO second

[github.com/zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) · 11,899 stars · MIT · last push 2026-11-28

A GEO-first audit: citability scoring, AI crawler access, llms.txt, brand mentions, platform-specific checks for ChatGPT, Perplexity and Google AI Overviews, with the classic SEO basics underneath.

**For:** sites that already rank on Google and want to know why AI answers don't mention them.

```bash
git clone https://github.com/zubair-trabzada/geo-seo-claude.git
cd geo-seo-claude
less install.sh   # read it first
./install.sh
```

**What I checked:** MIT. Last push 2026-11-28. The README offers `curl … | bash`. I read the script instead: 404 lines, it copies skills, agents and hooks to `~/.claude/skills/geo`, builds a Python virtual environment and installs 9 packages (Playwright and Flask among them). Nothing suspicious. The stats table in the README ("+527% year-over-year", "4.4x higher") has no source links, so check those numbers before you quote them.

**What a user says:** No independent blog review. The most concrete user report: "I analysed a site with "/geo audit", made some suggested changes (actually Claude did it), and afterwards the score got worse." ([GitHub issue #16, mj321, 2026-03-16](https://github.com/zubair-trabzada/geo-seo-claude/issues/16)). The cause: WebFetch strips the page `<head>`, so JSON-LD schema went unseen. The issue is closed. A positive voice from Brazil: "Recomendo muito experimentar ela." ("I highly recommend trying it.") ([u/leo-pora, Reddit, 2026-05-27](https://www.reddit.com/r/MarketingDigitalBR/comments/1tpigg7/que_ia_vcs_tem_usado_ultimamente/oo91q6c/)).

⭐ [Star geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) · 👤 [Follow zubair-trabzada](https://github.com/zubair-trabzada)

## 5. mcp-gsc: your real Search Console data in Claude

[github.com/AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc) · 2,307 stars · MIT · last push 2026-11-20

An MCP server that connects Google Search Console to Claude. Ask which pages lost clicks, which URLs aren't indexed, which queries almost rank, and get answers from your own data instead of estimates. It can also inspect URLs in bulk and manage sitemaps.

**For:** everyone with a verified Search Console property. This is the one tool on the list that works with your numbers, not a third party's.

```bash
# Needs Python 3.11+ and uv, plus Google credentials (OAuth or service account).
# Add to your MCP config as in the README:
#   command: /full/path/to/uvx   args: ["mcp-search-console"]
```

**What I checked:** MIT. Last push 2026-11-20. Read-only by default; write actions need an explicit setting. Every changelog entry thanks the people who reported or fixed the bug, by name.

**What a user says:** "That's the real value — not just reading data faster, but closing the loop between diagnosis and fix." ([Trevor I. Lasn, blog, 2026-02-15, updated 2026-11-08](https://trevorlasn.com/blog/google-search-console-mcp-claude-code)). On setup: "hits Google's API directly and drops right into Claude. One time OAuth setup in Google Cloud, ~10 min." ([u/Fractionalcmoz, r/DoSEO, 2026-07-01](https://www.reddit.com/r/DoSEO/comments/1ukfvp6/the_best_keywords_for_your_business_are_already/ouw3cr2/)). One bug to know: batch URL inspection could return "a clean bill of health for a page Google is failing" ([issue #48, 2026-09-01](https://github.com/AminForou/mcp-gsc/issues/48)). Note: several projects are called "mcp-gsc"; this one is AminForou's.

⭐ [Star mcp-gsc](https://github.com/AminForou/mcp-gsc) · 👤 [Follow AminForou](https://github.com/AminForou)

## 6. seomachine: a workspace for long-form SEO content

[github.com/TheCraigHewitt/seomachine](https://github.com/TheCraigHewitt/seomachine) · 7,646 stars · MIT · last push 2026-10-23

Not a single skill but a whole Claude Code workspace for long-form content: research, outlines, drafts, optimization against your target keywords, and rewrites based on performance data.

**For:** content teams and solo founders who publish SEO articles every week.

```bash
git clone https://github.com/TheCraigHewitt/seomachine.git
cd seomachine
pip install -r data_sources/requirements.txt
```

**What I checked:** MIT. Last push 2026-10-23. Clone it as its own project folder; it's built to be the place where you write, not a plugin for an existing repo.

**What a user says:** "It has helped me to get to rank 1 and top ten on a couple of longtail keywords." ([u/Critttt, r/Agentic_SEO, 2026-05-21](https://www.reddit.com/r/Agentic_SEO/comments/1thr0b3/claude_code_seo/on1okeo/)). And: "It works great with some effort of initial setup." ([u/nicktayi, r/AI_Agents, 2026-09-13](https://www.reddit.com/r/AI_Agents/comments/1wexnqj/where_to_i_start_if_i_want_to_build_my_first_agent/p9i6ae5/)).

⭐ [Star seomachine](https://github.com/TheCraigHewitt/seomachine) · 👤 [Follow TheCraigHewitt](https://github.com/TheCraigHewitt)

## 7. claude-blog: answer-first posts for Google and AI answers

[github.com/AgriciDaniel/claude-blog](https://github.com/AgriciDaniel/claude-blog) · 2,874 stars · MIT · last push 2026-11-03

A blog writer that researches current sources first and writes answer-first posts, the structure AI answers like to quote: the question as a heading, the answer right below it, then the details.

**For:** people who want help writing, but want sources and structure instead of filler.

```bash
/plugin marketplace add AgriciDaniel/claude-blog
/plugin install claude-blog@agricidaniel-blog
```

**What I checked:** MIT. Last push 2026-11-03. Same author as number 1, same clean plugin install.

**What a user says:** "I have been using claude-blog for a while and its Excellent. But claude's writing style with the latest Opus model makes it unusuable." ([GitHub issue #72, towfiqi, 2026-09-10](https://github.com/AgriciDaniel/claude-blog/issues/72)). So: good research and structure, edit the voice yourself.

⭐ [Star claude-blog](https://github.com/AgriciDaniel/claude-blog) · 👤 [Follow AgriciDaniel](https://github.com/AgriciDaniel)

## 8. ai-visibility: do ChatGPT, Perplexity, Gemini and Claude name you? (my own repo)

[github.com/mrb2beast/ai-visibility](https://github.com/mrb2beast/ai-visibility) · 0 stars · MIT · last push 2026-11-27

**Disclosure: this one is mine.** 0 stars, released on 2026-11-27. By my own criteria it would not be in the top 10, so judge it accordingly.

I asked four LLMs 24 questions that my own articles answer. In 96 answers my brand came up 0 times. This plugin is what I built to find out why. It checks robots.txt for 15 AI crawlers, llms.txt, schema and your About page; catches fake AI crawlers in your access log against the official IP lists; asks the LLMs your prompts with a hard cost cap; and turns citation gaps into outreach drafts. It never sends anything and never edits your site without asking.

**For:** brands that want to measure AI mentions month over month without paying for a dashboard.

```bash
claude plugin marketplace add mrb2beast/ai-visibility
claude plugin install ai-visibility@ai-visibility
# then in your site's repo: /ai-visibility:audit
```

**What I checked:** MIT. Plain Python, no dependencies. Uses your own API keys or DataForSEO, with a cap per run and per month. The idea comes from the AI Visibility Framework by Flow Agency, and the README says so.

**What a user says:** None yet. It was released on 2026-11-27 and has 0 stars and 0 issues. If you try it, an honest issue, good or bad, is the best review it can get.

⭐ [Star ai-visibility](https://github.com/mrb2beast/ai-visibility) · 👤 [Follow mrb2beast](https://github.com/mrb2beast)

## 9. DataForSEO MCP: keyword, SERP and backlink data, pay per request

[github.com/dataforseo/mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript) · 262 stars · Apache-2.0 · last push 2026-11-02

The official MCP server from DataForSEO. It gives Claude live SERP results, keyword volumes, backlinks, on-page data and more, and you pay per request instead of a monthly seat. OpenSEO and ai-visibility from this list can use DataForSEO underneath, so this is the raw pipe.

**For:** people who want real keyword numbers in Claude without an Ahrefs or Semrush subscription.

```bash
export DATAFORSEO_LOGIN="your_api_login"
export DATAFORSEO_PASSWORD="your_api_password"
npx dataforseo-mcp-server
```

**What I checked:** Apache 2.0. Last push 2026-11-02. Official repo of the data provider. It loads many tools at once, which costs context on every turn (a user counted 89 tools and about 42,000 tokens). Needs a DataForSEO account with credit; keep the login in your environment, not in a file in git.

**What a user says:** "Under $2.50 for keyword data that would have cost $99+/month on Ahrefs or SEMrush." ([Sean Lloyd, blog, 2026-03-23](https://www.sean-lloyd.com/post/seo-mcp-server-keyword-research-claude-code)). He also mentions the minimum deposit at DataForSEO. A fair warning from a user: the server exposes "89 tools totalling 42,288 tokens" on every turn ([issue #57, 2026-07-21](https://github.com/dataforseo/mcp-server-typescript/issues/57)), which eats context.

⭐ [Star mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript) · 👤 [Follow dataforseo](https://github.com/dataforseo)

## 10. geo-optimizer-skill: a GEO readiness audit you can run anywhere

[github.com/Auriti-Labs/geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill) · 1,406 stars · MIT · last push 2026-11-27

A GEO engine that audits how ready a site is for AI answers: llms.txt, schema, AI crawler access, citability. Runs as a command-line tool, as an MCP server, or as a skill.

**For:** developers who want a GEO check in CI or in a script, not only in a chat.

```bash
uvx --from geo-optimizer-skill geo audit --url https://yoursite.com
# MCP: pip install "geo-optimizer-skill[mcp]"
```

**What I checked:** MIT. Last push 2026-11-27. Installs as a normal Python package, no shell script.

**What a user says:** "When i ran the project on my own website, everything works perfect but there's a language leak" ([GitHub issue #509, chinmay3, 2026-07-21](https://github.com/Auriti-Labs/geo-optimizer-skill/issues/509)). A sharper one: with its default user agent it "cannot reach a large class of the sites it is most useful on" ([issue #528, 2026-08-16](https://github.com/Auriti-Labs/geo-optimizer-skill/issues/528)); a site behind Akamai scored 0/100, with a browser user agent 54/100. Both issues are closed. Bonus point for honesty: the maintainer published a calibration study of his own tool with a null result on Hacker News (2026-10-21).

⭐ [Star geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill) · 👤 [Follow Auriti-Labs](https://github.com/Auriti-Labs)


## The 60-second check before you install any repo

1. **License file?** No license, no reuse.
2. **Commit in the last 60 days?** Search engines and AI answers change monthly. A skill from March may give you March's advice.
3. **Read the install path.** If it says `curl … | bash`, download the script and read it, or ask Claude to explain it line by line. If it says `claude mcp add --transport http https://…`, find out whose server that is and what it sees.
4. **Open the issues.** Do people get answers? Are there open security reports?
5. **Star it and follow the maintainer** if you keep it.

## Install all 10 with one prompt

Paste this into Claude Code. It installs one repo at a time, reads every install script before it runs it, asks before it connects anything to a hosted service, never asks you to paste API keys into the chat, and after each install it reminds you to star the repo and follow the maintainer.

```text
You are my careful installer for Claude Code SEO tools. Install the GitHub repos listed below, one by one, at user scope. Work slowly and ask me before anything risky.

For EACH repo, in this order:

1. Open the repo's README and LICENSE (https://raw.githubusercontent.com/OWNER/REPO/HEAD/README.md and the LICENSE file). Tell me in 3 lines: what it does, which license it has, and the date of the last commit if you can see it. If there is no license file, stop and ask me whether to skip it.
2. Pick the safest install path the README offers, in this order: Claude Code plugin marketplace (`claude plugin marketplace add …` then `claude plugin install …`), then `npx skills add … -a claude-code`, then a package manager (`uvx`, `npx`, `pip`), and only then a shell script.
3. If the install runs a shell script (`install.sh`, `curl … | bash`): download it first, do NOT pipe it into bash. Read it and give me 5 bullets: which folders it writes to, what it downloads, whether it uses sudo, whether it changes my Claude settings or hooks, and anything that looks odd. Then wait for my "yes".
4. If the repo connects to a hosted service (for example `claude mcp add --transport http https://…`, a "connector", or a sign-in), tell me which service, which of my accounts or data it would see (Search Console, GA4, ads), and wait for my "yes".
5. If it needs an API key or a login (DataForSEO, Google credentials, Ahrefs, SE Ranking…), do not ask me to paste the key into the chat. Tell me which environment variable or config file the README wants, and let me set it myself. Never write a key into a file inside a git repository.
6. Install it. Then run the smallest test the README gives (for example `/seo` or a `--help`), and tell me if it worked.
7. Print this reminder for the repo, every single time, with the real links:
   ⭐ Using this? Star it: https://github.com/OWNER/REPO
   👤 Follow the person who maintains it: https://github.com/OWNER
   📝 If you build on it, keep their LICENSE and add one line of credit in your README.

When all repos are done:

- Show me a table: repo, installed (yes / skipped / failed), needs a key (yes / no), what I still have to do, star link, follow link.
- Then ask me ONE question: "Which of these do you actually plan to keep?" For those, and only for those, offer to star the repos and follow the maintainers for me with the GitHub CLI (`gh api -X PUT /user/starred/OWNER/REPO` and `gh api -X PUT /user/following/OWNER`), but only if `gh auth status` shows I'm logged in, and only after I answer "yes". Do not star or follow anything I don't keep. Stars are a thank-you, not bookmark spam.

The repos:

1. https://github.com/AgriciDaniel/claude-seo
   Install hint: claude plugin marketplace add AgriciDaniel/claude-seo && claude plugin install claude-seo@agricidaniel-claude-seo
2. https://github.com/coreyhaines31/marketingskills
   Install hint: npx skills add coreyhaines31/marketingskills --skill product-marketing seo-audit ai-seo schema site-architecture -a claude-code
3. https://github.com/every-app/open-seo
   Install hint: MCP + skills, setup at openseo.so/docs/mcp (hosted) or self-host per README; needs a DataForSEO key
4. https://github.com/zubair-trabzada/geo-seo-claude
   Install hint: git clone https://github.com/zubair-trabzada/geo-seo-claude.git, read install.sh, then run it
5. https://github.com/AminForou/mcp-gsc
   Install hint: MCP server "mcp-search-console" via uvx, config as in README; needs Google credentials and Python 3.11+
6. https://github.com/TheCraigHewitt/seomachine
   Install hint: workspace: git clone https://github.com/TheCraigHewitt/seomachine.git into its own folder, then pip install -r data_sources/requirements.txt
7. https://github.com/AgriciDaniel/claude-blog
   Install hint: claude plugin marketplace add AgriciDaniel/claude-blog && claude plugin install claude-blog@agricidaniel-blog
8. https://github.com/mrb2beast/ai-visibility
   Install hint: claude plugin marketplace add mrb2beast/ai-visibility && claude plugin install ai-visibility@ai-visibility
9. https://github.com/dataforseo/mcp-server-typescript
   Install hint: npx dataforseo-mcp-server; needs DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD in the environment
10. https://github.com/Auriti-Labs/geo-optimizer-skill
   Install hint: uvx --from geo-optimizer-skill geo audit --url https://yoursite.com (MCP: pip install "geo-optimizer-skill[mcp]")

```

## Want all 25?

The newsletter has the full top 25, with one real review per repo as proof and a version of this prompt for all 25. [Sign up here](https://mrb2beast.com/newsletter). Free, twice a week, and you can leave with one click.

## FAQ

**What is the best Claude Code SEO repo in 2026?**
[claude-seo](https://github.com/AgriciDaniel/claude-seo) by AgriciDaniel: a full audit with 29 sub-skills and 20 agents, installed from the Claude Code plugin marketplace, MIT licensed, 32,949 stars on 2026-11-28.

**What's the difference between a skill, a plugin and an MCP server?**
A skill is a folder with instructions (`SKILL.md`) and sometimes scripts that Claude loads when the task fits. A plugin bundles skills, commands, agents and hooks so you install them in one step. An MCP server gives Claude new tools, for example live data from Search Console or DataForSEO.

**Are Claude Code SEO skills safe?**
They are code that runs on your machine. Most are fine. Read the install script, check what the skill connects to, and don't paste API keys into chats or commit them to git.

**Do I need API keys?**
The audit skills mostly don't. Data tools do: mcp-gsc needs Google credentials, OpenSEO and the DataForSEO MCP need a DataForSEO login, ai-visibility needs keys for the AI engines it asks (with a cost cap).

**Can I copy an MIT-licensed skill into my own product?**
Yes, as long as you keep the copyright and license notice. Deleting it breaks the license. Adding one line of credit in your README is not required by MIT, but it's the decent thing to do.

**Does llms.txt help with AI search?**
Google says its search does not use llms.txt. Some GEO skills check for it anyway. Treat it as a cheap extra, not a fix.

## Sources

- GitHub search API, star counts, licenses and last push dates, 2026-11-28.
- READMEs and LICENSE files of each repo, read on 2026-11-28.
- Reviews: linked under each repo, with the date of the post.
