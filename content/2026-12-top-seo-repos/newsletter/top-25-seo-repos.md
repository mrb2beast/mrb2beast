# Newsletter: Top 25 Claude Code SEO repos

Status: **vorbereitet, nicht gesendet.** Senden erst nach Freigabe durch Tristan.
Stand der Zahlen: 2026-11-28. Vor dem Versand Sterne neu ziehen.
Zweck: Lead-Magnet aus dem Video (Kommentar „REPOS“ / Anmeldung) und reguläre Ausgabe.

**Betreff A:** The 25 best Claude Code SEO repos (and how not to steal them)
**Betreff B:** 25 free SEO repos. 3 lines of small print.
**Vorschau-Text:** One real review per repo, and one prompt that installs them all.

---

Hi,

here are the 25 best GitHub repos for SEO, GEO and AEO in Claude Code, as promised in the video. I searched 474 repos on 2026-11-28, read 45 READMEs, and looked for one real user per repo: someone who isn't the author and isn't selling an affiliate list. Where I found nobody, I say so.

Three lines of small print come with every one of them:

1. **Read it before you run it.** It runs in your terminal, on your files.
2. **Star it if you use it.** One click. It's the only salary most of these people get.
3. **Credit it if you build on it.** MIT and Apache say: keep the license notice. One line of credit in your README is just decent.

**Disclosure:** number 8 is mine. 0 stars, one day old. It's on the list because it's my list, and I'd rather tell you than hide it.

---

**1. [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)**
Full SEO audit: technical, E-E-A-T, schema, GEO, local, 29 sub-skills, 20 agents. 32,949 stars, MIT, last push 2026-11-26.
Install: claude plugin marketplace add AgriciDaniel/claude-seo && claude plugin install claude-seo@agricidaniel-claude-seo
Proof: "Incredible free tool, my org uses webflow and I can now get Claude to run the audits, give me an action plan" ([u/Benharris249 on Reddit, 2026-09-07](https://www.reddit.com/r/digital_marketing/comments/1w9pkna/what_is_the_best_ai_seo_toolagent_out_there_in/p8fcf7j/)). Counterpoint from an agency test: "It had completely missed the thin service pages that I put out for a test" ([Assertive Media, 2026-05-24](https://www.assertive-media.co.uk/blog/i-tested-claude-seo-agents-so-you-don-t-have-to)). Heads-up: it appends a footer linking to the maintainer's community after big reports ([r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/comments/1uyfssp/psa_claudeseo_115k_star_claude_code_seo_skill/)). Read before you send it to a client.
⭐ [Star it](https://github.com/AgriciDaniel/claude-seo) · 👤 [Follow AgriciDaniel](https://github.com/AgriciDaniel)

**2. [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)**
Marketing skills; SEO part: seo-audit, ai-seo, schema, site-architecture, programmatic SEO. 63,091 stars, MIT, last push 2026-11-26.
Install: npx skills add coreyhaines31/marketingskills --skill product-marketing seo-audit ai-seo schema site-architecture -a claude-code
Proof: "It works okay." And: "If you let it AI write it from scratch, most probably you will get AI slop text" ([u/The_Mr_Suit on Reddit, 2026-07-27](https://www.reddit.com/r/claudeskills/comments/1v7su7e/how_is_your_claude_skills_for_seo_working/p05r0zf/)).
⭐ [Star it](https://github.com/coreyhaines31/marketingskills) · 👤 [Follow coreyhaines31](https://github.com/coreyhaines31)

**3. [every-app/open-seo](https://github.com/every-app/open-seo)**
Open-source alternative to Semrush/Ahrefs, pay-as-you-go via your DataForSEO key. 29,134 stars, MIT, last push 2026-11-23.
Install: MCP + skills, setup at openseo.so/docs/mcp (hosted) or self-host per README; needs a DataForSEO key
Proof: "it's been a game changer for me. Super cheap. You just pay for data you want to look up." ([u/AdSquare4068 on Reddit, 2026-10-02](https://www.reddit.com/r/linkbuilding/comments/1wn676s/my_site_earns_less_than_the_big_seo_suites_cost/pdgzu52/)). A hosted customer complained about unclear credits ([issue #234](https://github.com/every-app/open-seo/issues/234)); the maintainer added clearer messages.
⭐ [Star it](https://github.com/every-app/open-seo) · 👤 [Follow every-app](https://github.com/every-app)

**4. [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude)**
GEO-first audit: citability, AI crawlers, llms.txt, brand mentions. 11,899 stars, MIT, last push 2026-11-28.
Install: git clone https://github.com/zubair-trabzada/geo-seo-claude.git, read install.sh, then run it
Proof: No independent review yet. A user report: "made some suggested changes (actually Claude did it), and afterwards the score got worse." ([issue #16, 2026-03-16, closed](https://github.com/zubair-trabzada/geo-seo-claude/issues/16)). Cause: schema in the page head was not seen.
⭐ [Star it](https://github.com/zubair-trabzada/geo-seo-claude) · 👤 [Follow zubair-trabzada](https://github.com/zubair-trabzada)

**5. [AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc)**
Your real Google Search Console data in Claude: queries, URL inspection, sitemaps. 2,307 stars, MIT, last push 2026-11-20.
Install: MCP server "mcp-search-console" via uvx, config as in README; needs Google credentials and Python 3.11+
Proof: "That's the real value — not just reading data faster, but closing the loop between diagnosis and fix." ([Trevor I. Lasn, 2026-02-15](https://trevorlasn.com/blog/google-search-console-mcp-claude-code)).
⭐ [Star it](https://github.com/AminForou/mcp-gsc) · 👤 [Follow AminForou](https://github.com/AminForou)

**6. [TheCraigHewitt/seomachine](https://github.com/TheCraigHewitt/seomachine)**
Claude Code workspace for researching, writing and optimizing long-form SEO articles. 7,646 stars, MIT, last push 2026-10-23.
Install: workspace: git clone https://github.com/TheCraigHewitt/seomachine.git into its own folder, then pip install -r data_sources/requirements.txt
Proof: "It has helped me to get to rank 1 and top ten on a couple of longtail keywords." ([u/Critttt on Reddit, 2026-05-21](https://www.reddit.com/r/Agentic_SEO/comments/1thr0b3/claude_code_seo/on1okeo/)).
⭐ [Star it](https://github.com/TheCraigHewitt/seomachine) · 👤 [Follow TheCraigHewitt](https://github.com/TheCraigHewitt)

**7. [AgriciDaniel/claude-blog](https://github.com/AgriciDaniel/claude-blog)**
Blog writer: current sources, answer-first posts for Google and AI answers. 2,874 stars, MIT, last push 2026-11-03.
Install: claude plugin marketplace add AgriciDaniel/claude-blog && claude plugin install claude-blog@agricidaniel-blog
Proof: "I have been using claude-blog for a while and its Excellent. But claude's writing style with the latest Opus model makes it unusuable." ([issue #72, 2026-09-10](https://github.com/AgriciDaniel/claude-blog/issues/72)).
⭐ [Star it](https://github.com/AgriciDaniel/claude-blog) · 👤 [Follow AgriciDaniel](https://github.com/AgriciDaniel)

**8. [mrb2beast/ai-visibility](https://github.com/mrb2beast/ai-visibility)** **(my own repo)**
Do ChatGPT, Perplexity, Gemini, Claude name your brand? Fake-crawler check, cost cap. 0 stars, MIT, last push 2026-11-27.
Install: claude plugin marketplace add mrb2beast/ai-visibility && claude plugin install ai-visibility@ai-visibility
Proof: None yet. Released 2026-11-27, 0 stars, 0 issues. An honest issue from you would be the first.
⭐ [Star it](https://github.com/mrb2beast/ai-visibility) · 👤 [Follow mrb2beast](https://github.com/mrb2beast)

**9. [dataforseo/mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript)**
Official DataForSEO MCP: SERP, keywords, backlinks, on-page, AI optimization data. 262 stars, Apache-2.0, last push 2026-11-02.
Install: npx dataforseo-mcp-server; needs DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD in the environment
Proof: "Under $2.50 for keyword data that would have cost $99+/month on Ahrefs or SEMrush." ([Sean Lloyd, 2026-03-23](https://www.sean-lloyd.com/post/seo-mcp-server-keyword-research-claude-code)).
⭐ [Star it](https://github.com/dataforseo/mcp-server-typescript) · 👤 [Follow dataforseo](https://github.com/dataforseo)

**10. [Auriti-Labs/geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill)**
GEO readiness audit: llms.txt, schema, AI crawler access, citability. 1,406 stars, MIT, last push 2026-11-27.
Install: uvx --from geo-optimizer-skill geo audit --url https://yoursite.com (MCP: pip install "geo-optimizer-skill[mcp]")
Proof: "everything works perfect but there's a language leak" ([issue #509, 2026-07-21](https://github.com/Auriti-Labs/geo-optimizer-skill/issues/509)). The maintainer even published a null result about his own scoring.
⭐ [Star it](https://github.com/Auriti-Labs/geo-optimizer-skill) · 👤 [Follow Auriti-Labs](https://github.com/Auriti-Labs)

**11. [Illyism/seo-skills](https://github.com/Illyism/seo-skills)**
30 SEO skills incl. technical roasts and Ahrefs/DataForSEO workflows; its .mcp.json also connects 3 remote MCP servers (aiseotracker.com, scribiz.com, awesome.tools). 2,194 stars, MIT, last push 2026-11-27.
Install: npx skills add Illyism/seo-skills -a claude-code (note: its .mcp.json adds 3 remote MCP servers)
Proof: No independent review found. My own check: its `.mcp.json` connects three remote MCP servers (aiseotracker.com, scribiz.com, awesome.tools); the README lists sponsor products. Know that before you install.
⭐ [Star it](https://github.com/Illyism/seo-skills) · 👤 [Follow Illyism](https://github.com/Illyism)

**12. [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills)**
120 marketing skills, the SEO/GEO line from seo-geo-claude-skills lives here. 3,209 stars, Apache-2.0, last push 2026-11-28.
Install: claude plugin marketplace add aaron-he-zhu/aaron-marketing-skills && claude plugin install aaron-marketing@aaron
Proof: No independent review found. A user report: "Once i deactivated the plugin, then it won't have any error." ([issue #5, 2026-04-11, closed](https://github.com/aaron-he-zhu/aaron-marketing-skills/issues/5)). Its hooks blocked normal commands; another user saw a Stop-hook loop ([issue #14](https://github.com/aaron-he-zhu/aaron-marketing-skills/issues/14)). Both closed.
⭐ [Star it](https://github.com/aaron-he-zhu/aaron-marketing-skills) · 👤 [Follow aaron-he-zhu](https://github.com/aaron-he-zhu)

**13. [nowork-studio/notfair-plugin](https://github.com/nowork-studio/notfair-plugin)**
SEO, GEO and Google Ads skills for agents. 4,327 stars, MIT, last push 2026-11-17.
Install: claude plugin marketplace add nowork-studio/notfair-plugin && claude plugin install notfair@nowork-studio
Proof: "The NotFair plugin provides reusable SEO, research, and writing procedures." ([Seppe Gadeyne, dev.to, 2026-09-14](https://dev.to/seppegadeyne/hermes-agent-for-seo-from-search-console-to-a-blog-post-1ap0), a walkthrough, not a verdict). Windows users hit token errors ([issue #71, closed](https://github.com/nowork-studio/notfair-plugin/issues/71)).
⭐ [Star it](https://github.com/nowork-studio/notfair-plugin) · 👤 [Follow nowork-studio](https://github.com/nowork-studio)

**14. [ericosiu/ai-marketing-skills](https://github.com/ericosiu/ai-marketing-skills)**
AI marketing skills incl. seo-ops, content ops, growth experiments. 3,887 stars, MIT, last push 2026-11-26.
Install: npx skills add ericosiu/ai-marketing-skills -s seo-ops -a claude-code
Proof: No independent review found, mostly hype threads. A real user bug report: "It fails silently (no error, no warning) — it reads like a quiet week rather than a broken pipeline." ([issue #11, 2026-07-17, open](https://github.com/ericosiu/ai-marketing-skills/issues/11)).
⭐ [Star it](https://github.com/ericosiu/ai-marketing-skills) · 👤 [Follow ericosiu](https://github.com/ericosiu)

**15. [onvoyage-ai/gtm-engineer-skills](https://github.com/onvoyage-ai/gtm-engineer-skills)**
AEO and GEO score improvement for websites. 1,378 stars, MIT, last push 2026-10-11.
Install: git clone https://github.com/onvoyage-ai/gtm-engineer-skills.git, then follow the README
Proof: No independent review found. 14 of its 15 issues were open without any reply on 2026-11-28, for example a user who found error pages being read as data while "debugging a SerpAPI key issue" ([issue #4, 2026-03-14](https://github.com/onvoyage-ai/gtm-engineer-skills/issues/4)). Check if it is still maintained before you rely on it.
⭐ [Star it](https://github.com/onvoyage-ai/gtm-engineer-skills) · 👤 [Follow onvoyage-ai](https://github.com/onvoyage-ai)

**16. [elmohq/elmo](https://github.com/elmohq/elmo)**
Open-source AEO/GEO tracking: how ChatGPT & co. answer about your brand. 760 stars, MIT, last push 2026-11-26.
Install: hosted: claude mcp add --transport http elmo https://app.elmohq.com/api/mcp; or self-host per README
Proof: "Elmo allows you to operate an AEO tool with only the necessary external APIs, scrapers, and server costs, making it extremely cost-effective." ([GIGAZINE, 2026-06-28](https://gigazine.net/gsc_news/en/20260628-elmo/), self-hosted with Docker). A self-hosting user: "Thanks for Elmo, it's a great project." ([issue #983, 2026-10-22](https://github.com/elmohq/elmo/issues/983), reporting a silent worker crash after an update, now closed).
⭐ [Star it](https://github.com/elmohq/elmo) · 👤 [Follow elmohq](https://github.com/elmohq)

**17. [iannuttall/seo](https://github.com/iannuttall/seo)**
Agent gets your Search Console, Analytics, Bing and crawl data. 649 stars, Apache-2.0, last push 2026-11-28.
Install: hosted: claude mcp add --transport http seoskill https://seoskill.dev/mcp; CLI per README
Proof: "For developers, static-site publishers, and automated Git workflows, it is a strong fit." And: "SEO Skill is not a polished multi-user SEO dashboard." ([Rost Glukhov, dev.to, 2026-10-04](https://dev.to/rosgluk/self-hosted-seo-tools-and-platforms-open-source-guide-15j6), a comparison, not a test).
⭐ [Star it](https://github.com/iannuttall/seo) · 👤 [Follow iannuttall](https://github.com/iannuttall)

**18. [squirrelscan/squirrelscan](https://github.com/squirrelscan/squirrelscan)**
Website QA for coding agents: 350+ rules across SEO, performance, security. 339 stars, MIT, last push 2026-11-27.
Install: claude plugin marketplace add squirrelscan/skills && claude plugin install squirrelscan@squirrelscan
Proof: A user who runs it at scale: "They are based on audits across 18 Shopify and 12 Storyblok projects using squirrel v0.0.108." ([issue #695, 2026-10-12](https://github.com/squirrelscan/squirrelscan/issues/695)). And a fair complaint: "Running a report and burning credits only for it to fail is frustrating." ([issue #26](https://github.com/squirrelscan/squirrelscan/issues/26)).
⭐ [Star it](https://github.com/squirrelscan/squirrelscan) · 👤 [Follow squirrelscan](https://github.com/squirrelscan)

**19. [seranking/seo-skills](https://github.com/seranking/seo-skills)**
Official SE Ranking skills on the SE Ranking MCP: briefs, AI search share. 218 stars, MIT, last push 2026-11-25.
Install: claude plugin marketplace add seranking/seo-skills && claude plugin install seo-skills@seranking; needs an SE Ranking account
Proof: No independent hands-on review found. A user bug, still open on 2026-11-28: "`scripts/pagespeed_check.py` crashes with `KeyError: 'audit_details'` on any full PageSpeed run" ([issue #3, 2026-06-03](https://github.com/seranking/seo-skills/issues/3)). Honor point: the README says its `seo-google` skill is "Adapted with attribution from AgriciDaniel/claude-seo". A company crediting a solo developer. That's how it's done.
⭐ [Star it](https://github.com/seranking/seo-skills) · 👤 [Follow seranking](https://github.com/seranking)

**20. [Bhanunamikaze/Agentic-SEO-Skill](https://github.com/Bhanunamikaze/Agentic-SEO-Skill)**
16 SEO sub-skills; openly credits claude-seo as its inspiration. 1,097 stars, MIT, last push 2026-10-14.
Install: download install.sh from the repo, read it, then run it with --target claude
Proof: A Next.js user reported about 40 false image warnings; the maintainer answered "Fixed on main in commit def9062" the same day ([issue #20, 2026-05-14](https://github.com/Bhanunamikaze/Agentic-SEO-Skill/issues/20)). Weak spot: non-Latin pages ("a word count of 2", [issue #32](https://github.com/Bhanunamikaze/Agentic-SEO-Skill/issues/32)). And it credits claude-seo openly in its README.
⭐ [Star it](https://github.com/Bhanunamikaze/Agentic-SEO-Skill) · 👤 [Follow Bhanunamikaze](https://github.com/Bhanunamikaze)

**21. [seo-skills/seo-audit-skill](https://github.com/seo-skills/seo-audit-skill)**
SEOmator: 398 audit rules in 20 categories. 1,002 stars, MIT, last push 2026-11-19.
Install: claude mcp add seomator-audit -- npx -y @seomator/seo-audit mcp
Proof: A user bug, reproduced by a second user: Russian pages with 400 to 500 words are reported as "Extremely thin content: 18 words" ([issue #17, 2026-11-21](https://github.com/seo-skills/seo-audit-skill/issues/17)). Fine for English sites; test it on yours. The repo belongs to the vendor SEOmator.
⭐ [Star it](https://github.com/seo-skills/seo-audit-skill) · 👤 [Follow seo-skills](https://github.com/seo-skills)

**22. [leopard627/fire-your-seo-agency](https://github.com/leopard627/fire-your-seo-agency)**
SEO, AEO, GEO, LLMO audit and fixes. 1,024 stars, MIT, last push 2026-11-03.
Install: claude plugin marketplace add leopard627/fire-your-seo-agency && claude plugin install fire-your-seo-agency@fire-your-seo-agency
Proof: A real-use report from Korea: "Naver's blog editor doesn't render markdown, so `#`/`##` headings were showing up as literal characters in published posts" ([PR #4, 2026-09-23](https://github.com/leopard627/fire-your-seo-agency/pull/4)). The maintainer said he would add the finding to the docs.
⭐ [Star it](https://github.com/leopard627/fire-your-seo-agency) · 👤 [Follow leopard627](https://github.com/leopard627)

**23. [limelit-co/open](https://github.com/limelit-co/open)**
Self-hosted AI visibility tracking across ChatGPT, Claude, Perplexity, Gemini. 455 stars, Apache-2.0, last push 2026-11-26.
Install: self-host per README, then claude mcp add limelit as shown there
Proof: "Four prompts, four AI Overviews, no failures, 33 seconds." ([krammer liu, dev.to, 2026-11-27](https://dev.to/krammer/track-your-brand-in-google-ai-overviews-with-limelit-open-and-your-own-apify-account-e9j)). Disclosure from him: he built the paid Apify actor the setup uses. No fully independent review yet.
⭐ [Star it](https://github.com/limelit-co/open) · 👤 [Follow limelit-co](https://github.com/limelit-co)

**24. [saurabhsharma2u/search-console-mcp](https://github.com/saurabhsharma2u/search-console-mcp)**
Search Console, Bing Webmaster Tools and GA4 in one MCP server. 334 stars, MIT, last push 2026-10-21.
Install: npx search-console-mcp setup
Proof: "First of all thanks for you effort and project! I was giving it a try as it seems really promising." ([issue #65, Kenzitron, 2026-03-10](https://github.com/saurabhsharma2u/search-console-mcp/issues/65), reporting a Bing data bug, now closed). All issues closed on 2026-11-28, which says something about the maintainer.
⭐ [Star it](https://github.com/saurabhsharma2u/search-console-mcp) · 👤 [Follow saurabhsharma2u](https://github.com/saurabhsharma2u)

**25. [danishashko/geo-aeo-tracker](https://github.com/danishashko/geo-aeo-tracker)**
Open-source AI visibility tracker and AEO audit (ChatGPT, Perplexity, Gemini, AI Mode). 337 stars, MIT, last push 2026-11-11.
Install: npx geo-aeo-tracker audit https://yoursite.com (app and MCP: see README)
Proof: "thanks for building this, the local-first BYOK approach and the "competitors cited but you aren't" finder are genuinely useful." ([issue #9, VictorOsondu, 2026-07-21](https://github.com/danishashko/geo-aeo-tracker/issues/9)). The same user pointed out the repo had no license file, so nobody could legally reuse it. The maintainer added MIT. Exactly how it should go.
⭐ [Star it](https://github.com/danishashko/geo-aeo-tracker) · 👤 [Follow danishashko](https://github.com/danishashko)

---

**Install all 25 with one prompt**

Paste this into Claude Code. It goes one repo at a time, reads every install script before it runs it, asks before it connects anything to a hosted service, never asks for your API keys in the chat, and reminds you after each install to star the repo and follow the maintainer. At the end it asks which ones you'll actually keep, and only offers to star those.

Honest tip: don't install all 25. Pick the 3 that match your job. The prompt works with any shorter list.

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
11. https://github.com/Illyism/seo-skills
   Install hint: npx skills add Illyism/seo-skills -a claude-code (note: its .mcp.json adds 3 remote MCP servers)
12. https://github.com/aaron-he-zhu/aaron-marketing-skills
   Install hint: claude plugin marketplace add aaron-he-zhu/aaron-marketing-skills && claude plugin install aaron-marketing@aaron
13. https://github.com/nowork-studio/notfair-plugin
   Install hint: claude plugin marketplace add nowork-studio/notfair-plugin && claude plugin install notfair@nowork-studio
14. https://github.com/ericosiu/ai-marketing-skills
   Install hint: npx skills add ericosiu/ai-marketing-skills -s seo-ops -a claude-code
15. https://github.com/onvoyage-ai/gtm-engineer-skills
   Install hint: git clone https://github.com/onvoyage-ai/gtm-engineer-skills.git, then follow the README
16. https://github.com/elmohq/elmo
   Install hint: hosted: claude mcp add --transport http elmo https://app.elmohq.com/api/mcp; or self-host per README
17. https://github.com/iannuttall/seo
   Install hint: hosted: claude mcp add --transport http seoskill https://seoskill.dev/mcp; CLI per README
18. https://github.com/squirrelscan/squirrelscan
   Install hint: claude plugin marketplace add squirrelscan/skills && claude plugin install squirrelscan@squirrelscan
19. https://github.com/seranking/seo-skills
   Install hint: claude plugin marketplace add seranking/seo-skills && claude plugin install seo-skills@seranking; needs an SE Ranking account
20. https://github.com/Bhanunamikaze/Agentic-SEO-Skill
   Install hint: download install.sh from the repo, read it, then run it with --target claude
21. https://github.com/seo-skills/seo-audit-skill
   Install hint: claude mcp add seomator-audit -- npx -y @seomator/seo-audit mcp
22. https://github.com/leopard627/fire-your-seo-agency
   Install hint: claude plugin marketplace add leopard627/fire-your-seo-agency && claude plugin install fire-your-seo-agency@fire-your-seo-agency
23. https://github.com/limelit-co/open
   Install hint: self-host per README, then claude mcp add limelit as shown there
24. https://github.com/saurabhsharma2u/search-console-mcp
   Install hint: npx search-console-mcp setup
25. https://github.com/danishashko/geo-aeo-tracker
   Install hint: npx geo-aeo-tracker audit https://yoursite.com (app and MCP: see README)

```

---

**Your homework**

Open `~/.claude/skills`. For every skill you actually use, star its repo. Two minutes. If you built something on top of one, add one line of credit.

The video with the top 5 and the bonus: [YouTube-Link eintragen]
The top 10 with install commands: [Artikel-Link eintragen, wenn live]

Tristan
Mr. B2BEAST

P.S. Found a repo that should be on this list? Reply with the link. If it holds up, it goes into the next update, with credit to you.
