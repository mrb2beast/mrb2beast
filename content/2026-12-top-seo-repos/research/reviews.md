# Reviews und Belege je Repo

Stand 2026-11-28. Gesucht von drei Recherche-Agenten, die schärfsten Punkte selbst nachgeprüft (Footer in claude-seo, SE-Ranking-Credit, Lizenz von seo-skills, `.mcp.json` von seo-skills, Issues von search-console-mcp und geo-aeo-tracker).

## Regeln

- Nur Stimmen von Menschen, die nicht der Autor sind und nicht an einer Affiliate-Liste verdienen. Wo es Verbindungen gibt, steht es dabei.
- Zitate wörtlich, mit Datum und Link. GitHub-Zitate sind gegen die GitHub-API geprüft.
- **Reddit:** Konnte aus der Sandbox nicht geöffnet werden (gesperrt). Die Reddit-Zitate kommen aus dem öffentlichen Reddit-Archiv (pullpush) und sind dort wörtlich geprüft. **Vor dem Schnitt und vor dem Versand jeden Reddit-Link einmal von Hand öffnen.** Wenn ein Beitrag gelöscht oder geändert ist: Zitat raus.
- X/Twitter ließ sich nicht öffnen (403). Darum kein X-Zitat.
- Hacker News: zu keinem der Top 10 eine brauchbare Diskussion (nur Show-HN-Posts ohne Kommentare).
- Ehrliche Lage: Für die meisten Repos gibt es **keine unabhängige Review**, nur GitHub-Issues von echten Nutzern. Das steht im Newsletter genau so.

## Je Repo

### 1. AgriciDaniel/claude-seo

Mixed, and that is the honest picture. A marketer on Reddit: "Incredible free tool, my org uses webflow and I can now get Claude to run the audits, give me an action plan" ([u/Benharris249, r/digital_marketing, 2026-09-07](https://www.reddit.com/r/digital_marketing/comments/1w9pkna/what_is_the_best_ai_seo_toolagent_out_there_in/p8fcf7j/)). An SEO agency that planted thin test pages on its own site: "It had completely missed the thin service pages that I put out for a test" ([Daniel Foley Carter, Assertive Media, 2026-05-24](https://www.assertive-media.co.uk/blog/i-tested-claude-seo-agents-so-you-don-t-have-to)). And a heads-up with 269 upvotes on [r/ClaudeAI (2026-07-16)](https://www.reddit.com/r/ClaudeAI/comments/1uyfssp/psa_claudeseo_115k_star_claude_code_seo_skill/): after major deliverables the skill appends a footer that links to the maintainer's Skool community. I checked on 2026-11-28, it is still in `skills/seo/SKILL.md`. It's visible, not hidden. Just read the report before it goes to a client.

### 2. coreyhaines31/marketingskills

"It works okay." And: "If you let it AI write it from scratch, most probably you will get AI slop text, which is bad for your marketing." ([u/The_Mr_Suit, r/claudeskills, 2026-07-27](https://www.reddit.com/r/claudeskills/comments/1v7su7e/how_is_your_claude_skills_for_seo_working/p05r0zf/)). On the seo-audit skill: "It came up with some decent feedback like have faq pages, standard author info for blogs, need to add user reviews" ([u/cwakare, r/SEO, 2026-06-28](https://www.reddit.com/r/SEO/comments/1uhha4a/apparently_my_site_has_no_seo_at_all/ou8ra2p/)).

### 3. every-app/open-seo

"it's been a game changer for me. Super cheap. You just pay for data you want to look up." ([u/AdSquare4068, r/linkbuilding, 2026-10-02](https://www.reddit.com/r/linkbuilding/comments/1wn676s/my_site_earns_less_than_the_big_seo_suites_cost/pdgzu52/)). The other side: a paying customer of the hosted plan complained about "Credit feature where you are not made informed or have any usage metric to plan your queries/research." ([GitHub issue #234, 2026-08-18](https://github.com/every-app/open-seo/issues/234)). The maintainer answered on 2026-10-14 that clearer credit messages and a confirmation step were added.

### 4. zubair-trabzada/geo-seo-claude

No independent blog review. The most concrete user report: "I analysed a site with "/geo audit", made some suggested changes (actually Claude did it), and afterwards the score got worse." ([GitHub issue #16, mj321, 2026-03-16](https://github.com/zubair-trabzada/geo-seo-claude/issues/16)). The cause: WebFetch strips the page `<head>`, so JSON-LD schema went unseen. The issue is closed. A positive voice from Brazil: "Recomendo muito experimentar ela." ("I highly recommend trying it.") ([u/leo-pora, Reddit, 2026-05-27](https://www.reddit.com/r/MarketingDigitalBR/comments/1tpigg7/que_ia_vcs_tem_usado_ultimamente/oo91q6c/)).

### 5. AminForou/mcp-gsc

"That's the real value — not just reading data faster, but closing the loop between diagnosis and fix." ([Trevor I. Lasn, blog, 2026-02-15, updated 2026-11-08](https://trevorlasn.com/blog/google-search-console-mcp-claude-code)). On setup: "hits Google's API directly and drops right into Claude. One time OAuth setup in Google Cloud, ~10 min." ([u/Fractionalcmoz, r/DoSEO, 2026-07-01](https://www.reddit.com/r/DoSEO/comments/1ukfvp6/the_best_keywords_for_your_business_are_already/ouw3cr2/)). One bug to know: batch URL inspection could return "a clean bill of health for a page Google is failing" ([issue #48, 2026-09-01](https://github.com/AminForou/mcp-gsc/issues/48)). Note: several projects are called "mcp-gsc"; this one is AminForou's.

### 6. TheCraigHewitt/seomachine

"It has helped me to get to rank 1 and top ten on a couple of longtail keywords." ([u/Critttt, r/Agentic_SEO, 2026-05-21](https://www.reddit.com/r/Agentic_SEO/comments/1thr0b3/claude_code_seo/on1okeo/)). And: "It works great with some effort of initial setup." ([u/nicktayi, r/AI_Agents, 2026-09-13](https://www.reddit.com/r/AI_Agents/comments/1wexnqj/where_to_i_start_if_i_want_to_build_my_first_agent/p9i6ae5/)).

### 7. AgriciDaniel/claude-blog

"I have been using claude-blog for a while and its Excellent. But claude's writing style with the latest Opus model makes it unusuable." ([GitHub issue #72, towfiqi, 2026-09-10](https://github.com/AgriciDaniel/claude-blog/issues/72)). So: good research and structure, edit the voice yourself.

### 8. mrb2beast/ai-visibility

None yet. It was released on 2026-11-27 and has 0 stars and 0 issues. If you try it, an honest issue, good or bad, is the best review it can get.

### 9. dataforseo/mcp-server-typescript

"Under $2.50 for keyword data that would have cost $99+/month on Ahrefs or SEMrush." ([Sean Lloyd, blog, 2026-03-23](https://www.sean-lloyd.com/post/seo-mcp-server-keyword-research-claude-code)). He also mentions the minimum deposit at DataForSEO. A fair warning from a user: the server exposes "89 tools totalling 42,288 tokens" on every turn ([issue #57, 2026-07-21](https://github.com/dataforseo/mcp-server-typescript/issues/57)), which eats context.

### 10. Auriti-Labs/geo-optimizer-skill

"When i ran the project on my own website, everything works perfect but there's a language leak" ([GitHub issue #509, chinmay3, 2026-07-21](https://github.com/Auriti-Labs/geo-optimizer-skill/issues/509)). A sharper one: with its default user agent it "cannot reach a large class of the sites it is most useful on" ([issue #528, 2026-08-16](https://github.com/Auriti-Labs/geo-optimizer-skill/issues/528)); a site behind Akamai scored 0/100, with a browser user agent 54/100. Both issues are closed. Bonus point for honesty: the maintainer published a calibration study of his own tool with a null result on Hacker News (2026-10-21).

### 11. Illyism/seo-skills

No independent review found. My own finding: its `.mcp.json` connects three remote MCP servers (aiseotracker.com, scribiz.com, awesome.tools), and the README lists the maintainer's supporting products under "Sponsors". Fine if you want them, but know it before you install.

### 12. aaron-he-zhu/aaron-marketing-skills

No independent review found. A user report: "Once i deactivated the plugin, then it won't have any error." ([issue #5, 2026-04-11, closed](https://github.com/aaron-he-zhu/aaron-marketing-skills/issues/5)). Its hooks blocked normal commands; another user saw a Stop-hook loop ([issue #14](https://github.com/aaron-he-zhu/aaron-marketing-skills/issues/14)). Both closed.

### 13. nowork-studio/notfair-plugin

"The NotFair plugin provides reusable SEO, research, and writing procedures." ([Seppe Gadeyne, dev.to, 2026-09-14](https://dev.to/seppegadeyne/hermes-agent-for-seo-from-search-console-to-a-blog-post-1ap0), a walkthrough, not a verdict). Windows users hit token errors ([issue #71, closed](https://github.com/nowork-studio/notfair-plugin/issues/71)).

### 14. ericosiu/ai-marketing-skills

No independent review found, mostly hype threads. A real user bug report: "It fails silently (no error, no warning) — it reads like a quiet week rather than a broken pipeline." ([issue #11, 2026-07-17, open](https://github.com/ericosiu/ai-marketing-skills/issues/11)).

### 15. onvoyage-ai/gtm-engineer-skills

No independent review found. 14 of its 15 issues were open without any reply on 2026-11-28, for example a user who found error pages being read as data while "debugging a SerpAPI key issue" ([issue #4, 2026-03-14](https://github.com/onvoyage-ai/gtm-engineer-skills/issues/4)). Check if it is still maintained before you rely on it.

### 16. elmohq/elmo

"Elmo allows you to operate an AEO tool with only the necessary external APIs, scrapers, and server costs, making it extremely cost-effective." ([GIGAZINE, 2026-06-28](https://gigazine.net/gsc_news/en/20260628-elmo/), self-hosted with Docker). A self-hosting user: "Thanks for Elmo, it's a great project." ([issue #983, 2026-10-22](https://github.com/elmohq/elmo/issues/983), reporting a silent worker crash after an update, now closed).

### 17. iannuttall/seo

"For developers, static-site publishers, and automated Git workflows, it is a strong fit." And: "SEO Skill is not a polished multi-user SEO dashboard." ([Rost Glukhov, dev.to, 2026-10-04](https://dev.to/rosgluk/self-hosted-seo-tools-and-platforms-open-source-guide-15j6), a comparison, not a test).

### 18. squirrelscan/squirrelscan

A user who runs it at scale: "They are based on audits across 18 Shopify and 12 Storyblok projects using squirrel v0.0.108." ([issue #695, 2026-10-12](https://github.com/squirrelscan/squirrelscan/issues/695)). And a fair complaint: "Running a report and burning credits only for it to fail is frustrating." ([issue #26](https://github.com/squirrelscan/squirrelscan/issues/26)).

### 19. seranking/seo-skills

No independent hands-on review found. A user bug, still open on 2026-11-28: "`scripts/pagespeed_check.py` crashes with `KeyError: 'audit_details'` on any full PageSpeed run" ([issue #3, 2026-06-03](https://github.com/seranking/seo-skills/issues/3)). Honor point: the README says its `seo-google` skill is "Adapted with attribution from AgriciDaniel/claude-seo". A company crediting a solo developer. That's how it's done.

### 20. Bhanunamikaze/Agentic-SEO-Skill

A Next.js user reported about 40 false image warnings; the maintainer answered "Fixed on main in commit def9062" the same day ([issue #20, 2026-05-14](https://github.com/Bhanunamikaze/Agentic-SEO-Skill/issues/20)). Weak spot: non-Latin pages ("a word count of 2", [issue #32](https://github.com/Bhanunamikaze/Agentic-SEO-Skill/issues/32)). And it credits claude-seo openly in its README.

### 21. seo-skills/seo-audit-skill

A user bug, reproduced by a second user: Russian pages with 400 to 500 words are reported as "Extremely thin content: 18 words" ([issue #17, 2026-11-21](https://github.com/seo-skills/seo-audit-skill/issues/17)). Fine for English sites; test it on yours. The repo belongs to the vendor SEOmator.

### 22. leopard627/fire-your-seo-agency

A real-use report from Korea: "Naver's blog editor doesn't render markdown, so `#`/`##` headings were showing up as literal characters in published posts" ([PR #4, 2026-09-23](https://github.com/leopard627/fire-your-seo-agency/pull/4)). The maintainer said he would add the finding to the docs.

### 23. limelit-co/open

"Four prompts, four AI Overviews, no failures, 33 seconds." ([krammer liu, dev.to, 2026-11-27](https://dev.to/krammer/track-your-brand-in-google-ai-overviews-with-limelit-open-and-your-own-apify-account-e9j)). Disclosure from him: he built the paid Apify actor the setup uses. No fully independent review yet.

### 24. saurabhsharma2u/search-console-mcp

"First of all thanks for you effort and project! I was giving it a try as it seems really promising." ([issue #65, Kenzitron, 2026-03-10](https://github.com/saurabhsharma2u/search-console-mcp/issues/65), reporting a Bing data bug, now closed). All issues closed on 2026-11-28, which says something about the maintainer.

### 25. danishashko/geo-aeo-tracker

"thanks for building this, the local-first BYOK approach and the "competitors cited but you aren't" finder are genuinely useful." ([issue #9, VictorOsondu, 2026-07-21](https://github.com/danishashko/geo-aeo-tracker/issues/9)). The same user pointed out the repo had no license file, so nobody could legally reuse it. The maintainer added MIT. Exactly how it should go.

## Nicht verwendet

- Ryan Doser (ryandoser.com) zu DataForSEO und OpenSEO: Affiliate-Links offen genannt, zu OpenSEO laut eigener Aussage nicht selbst getestet.
- Zentor (zentor.ai) zu fire-your-seo-agency: Content-Marketing eines SaaS-Anbieters.
- Ry Walker Research (rywalker.com): Analysen ohne eigenen Test. Gute Einordnung, aber keine Nutzerstimme. Zitat zu Agentic-SEO-Skill: „Derivative core — heavily built from claude-seo“ (das Repo nennt claude-seo offen).
- Viral-Threads auf X („BREAKING… open sourced“), Verzeichnis-Seiten, automatisch erzeugte „Reviews“.
- Ryze (open-seo-mcp-skills): keine unabhängige Stimme gefunden; 0 Pull Requests, Issues nur Spam und Eigenwerbung. Trustpilot-Bewertungen betreffen die Ryze-Plattform, nicht das Repo.
