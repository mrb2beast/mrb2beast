# Übergabe: Cloud-Sitzung → lokale Sitzung auf dem Mac

Stand 2026-11-28. Diese Datei fasst die Cloud-Sitzung zusammen (https://claude.ai/code/session_016oa5W3yVh68qwY52C7hoHu). Branch: `claude/blissful-cori-a5o44u`. Draft-PR: https://github.com/mrb2beast/mrb2beast/pull/1

## Der Auftrag (von Tristan)

Erstes Top-5/Top-10-Video für Mr. B2BEAST: „Die besten GitHub-Repos für SEO / GEO / AEO 2026“ für Claude Code.

1. DataForSEO: Keywords und Suchvolumen prüfen.
2. Tiefe Recherche auf GitHub: Top 25 SEO-Repos für Claude Code.
3. Screenshots.
4. Trichter: Video Top 5 → alle 10 auf der Website → alle 25 im Newsletter (Anmeldung), Newsletter dann senden.

Wichtig dabei:

- Roter Faden: die Repos ehren. Kritisch, sarkastisch und witzig (Mr.-B2BEAST-Stil) gegen das Nutzen ohne Lesen, ohne Stern, ohne Folgen, und gegen das „Klauen“ von Repos.
- 3 Shorts statt 5.
- Screenshots der relevantesten Reviews im Video.
- Ausführlicher Blogartikel mit einem Claude-Code-Prompt, der alle Repos installiert und daran erinnert, den Repos zu folgen (Stern, Maintainer folgen).
- Newsletter mit den Top 25, ohne Screenshots, aber je Repo ein Beleg (echte, relevante Review).
- Tristans eigenes Repo `mrb2beast/ai-visibility` auf Platz 8 der Top 10 und im Video als Spezial-Bonus (Top 5 + Bonus).

## Was fertig ist (alles in diesem Ordner)

| Datei | Inhalt |
|---|---|
| `README.md` | Überblick, Trichter, offene Punkte vor dem Upload |
| `research/keywords.md` | Keyword-Signale aus Google- und YouTube-Autocomplete, **ohne Suchvolumen**, plus Keyword-Liste für DataForSEO |
| `research/ranking.md` | Kriterien, die Top 25, „geprüft, aber nicht drin“, Belege für den roten Faden |
| `research/top25.csv` | Rohdaten: Sterne, Forks, Lizenz, Daten, Installationsweg (Stand 2026-11-28) |
| `research/reviews.md` | Je Repo unabhängige Stimmen mit wörtlichem Zitat, Datum, Link; Lücken offen benannt |
| `video/script.md` + `video/szenen-v1.csv` | Skript v1: 93 Szenen, 1.419 Wörter, ca. 9:54. CSV mit denselben Spalten wie die bisherigen Feedback-Sheets |
| `video/shorts.md` | 3 Shorts: „You stole it“, „Read the install script“, „Whose server?“ |
| `video/youtube.md` | Titel A/B, Thumbnail, Beschreibung mit Kapiteln, angehefteter Kommentar, Tags |
| `blog/claude-code-seo-repos.md` | Top-10-Artikel (Englisch) mit Installations-Prompt für alle 10 |
| `newsletter/top-25-seo-repos.md` | Top 25 (Englisch), je Repo ein Beleg, Prompt für alle 25. **Vorbereitet, nicht gesendet.** |
| `screenshots/` | 10 Repo-Seiten, Credit-Belege (`honor-*`), Install- und Review-Belege (`review-*`) |

## Entscheidungen, die schon gefallen sind

- Haupt-Keyword vorläufig **„claude code seo“** (nur Autocomplete-Signale, keine Zahlen). **Erledigt 2026-11-28 auf dem Mac:** mit DataForSEO-Zahlen jetzt **„claude seo skills“** (590/Monat, KD 11); Titel in `video/youtube.md` und im Artikel angepasst. Slug `/claude-code-seo-repos` noch unverändert.
- Ranking nach Kriterien (Claude-Code-Fit, Fokus SEO/GEO/AEO, gepflegt, Lizenzdatei, sichere Installation, echte Nutzerstimme). Sterne zählen, entscheiden aber nicht.
- **Platz 8 / Bonus = eigenes Repo**, 0 Sterne, seit 2026-11-27. Überall offen als „my own repo / full disclosure“ markiert. Bitte so lassen.
- **Ryze-AI-Adgent/open-seo-mcp-skills** (10.711 Sterne) ist **nicht** in den Top 25: keine unabhängige Stimme, 0 Pull Requests, gehosteter Connector zu Plänen ab 89 USD/Monat. Im Video nur als fair formuliertes Beispiel („not evil, a business model“).
- Platz 9 = offizieller DataForSEO-MCP (unabhängiger Test von Sean Lloyd), Platz 11 = Illyism/seo-skills (verbindet über `.mcp.json` drei fremde MCP-Server).
- Platz 24 = saurabhsharma2u/search-console-mcp, Platz 25 = danishashko/geo-aeo-tracker.
- Bester „Ehre“-Beleg: SE Ranking schreibt im README „Adapted with attribution from AgriciDaniel/claude-seo“. Bester „Lies es vorher“-Beleg: claude-seo hängt nach großen Berichten einen Footer mit Link auf die eigene Skool-Community an (`skills/seo/SKILL.md`, „Community Footer“).

## Offene Aufgaben, in dieser Reihenfolge

### 1. DataForSEO-Suchvolumen (der Grund für den Umzug)

**Erledigt 2026-11-28 auf dem Mac.** Ein lokales DataForSEO-MCP gibt es nicht; die direkte API über `seo/tools/dfs.py` (Hetzner-Repo) ging: kostenlose Abfrage `appendix/user_data` = Status 20000, Kosten 0. Suchvolumen, CPC und KD für 30 Keywords stehen in `research/keywords.md` (Kosten 0,13 USD). Haupt-Keyword jetzt **claude seo skills**. Offen: Slug `/claude-code-seo-repos` behalten oder auf `/claude-seo-skills` ändern (Tristans Entscheidung, Seite ist noch nicht live).

- In der Cloud ging DataForSEO nicht: Die alte Composio-Verbindung liefert Fehler 40100, und der claude.ai-Connector „BBpw2“ scheitert mit 404 (wahrscheinlich falsche URL; richtig ist `https://mcp.dataforseo.com/mcp`).
- Hier auf dem Mac zuerst mit einer **kostenlosen** Abfrage prüfen, ob das lokale DataForSEO-MCP geht (z. B. Konto/`user_data`). Ergebnis Tristan melden.
- Dann die Liste unter „Wenn DataForSEO wieder geht“ in `research/keywords.md` abfragen: Suchvolumen, CPC, Keyword Difficulty, USA, Englisch. Das kostet ein paar Cent.
- `research/keywords.md`: Abschnitt „Was nicht ging“ durch eine Tabelle mit den Zahlen und dem Abfragedatum ersetzen. Empfehlung prüfen.
- Ändert sich das Haupt-Keyword: Titel in `video/youtube.md` und im Artikel (`blog/claude-code-seo-repos.md`, Frontmatter `title`, `keyword`, H1) anpassen.

### 2. Reddit-Zitate live prüfen

**Stand 2026-11-28 auf dem Mac: noch nicht geprüft.** Versucht: gstack-Headless-Browser (Reddit: „blocked by network security“), Claude in Chrome (reddit.com ist dort gesperrt: „not allowed due to safety restrictions“), Reddit-API über Composio (`reddit_kongo-chawan`: 429 Too Many Requests, auch einzeln und nach 2,5 Minuten Pause). Nächster Weg: Tristan öffnet die 9 Links selbst, oder Composio-Reddit später noch einmal versuchen (Kommentar-IDs: t1_p9i6ae5, t1_on1okeo, t3_1uyfssp, t1_ouw3cr2, t1_oo91q6c, t1_ou8ra2p, t1_p05r0zf, t1_p8fcf7j, t1_pdgzu52).

Die Cloud konnte Reddit nicht öffnen. Die Zitate sind nur gegen das öffentliche Reddit-Archiv geprüft. Hier im Browser jeden Link öffnen und prüfen, dass der Beitrag noch steht und das Zitat wörtlich stimmt. Gelöscht oder geändert: Zitat aus Skript, Artikel, Newsletter und `research/reviews.md` nehmen und Tristan sagen, was ersetzt werden muss.

```
https://www.reddit.com/r/AI_Agents/comments/1wexnqj/where_to_i_start_if_i_want_to_build_my_first_agent/p9i6ae5/
https://www.reddit.com/r/Agentic_SEO/comments/1thr0b3/claude_code_seo/on1okeo/
https://www.reddit.com/r/ClaudeAI/comments/1uyfssp/psa_claudeseo_115k_star_claude_code_seo_skill/
https://www.reddit.com/r/DoSEO/comments/1ukfvp6/the_best_keywords_for_your_business_are_already/ouw3cr2/
https://www.reddit.com/r/MarketingDigitalBR/comments/1tpigg7/que_ia_vcs_tem_usado_ultimamente/oo91q6c/
https://www.reddit.com/r/SEO/comments/1uhha4a/apparently_my_site_has_no_seo_at_all/ou8ra2p/
https://www.reddit.com/r/claudeskills/comments/1v7su7e/how_is_your_claude_skills_for_seo_working/p05r0zf/
https://www.reddit.com/r/digital_marketing/comments/1w9pkna/what_is_the_best_ai_seo_toolagent_out_there_in/p8fcf7j/
https://www.reddit.com/r/linkbuilding/comments/1wn676s/my_site_earns_less_than_the_big_seo_suites_cost/pdgzu52/
```

Optional: Screenshots der wichtigsten Reddit-Beiträge in `screenshots/` legen (`review-08-…png` usw.), dann können die Reddit-Karten im Video echte Screenshots sein.

### 3. Vor dem Upload

- Sterne der Top 10 neu ziehen und Zahlen in Skript, Artikel, Newsletter und `research/top25.csv` angleichen.
- Seiten auf mrb2beast.com: Artikel unter `/claude-code-seo-repos`, Lead-Magnet für die Top 25 (Vorschlag `/seo-repos`, Kommentar-Keyword „REPOS“). Nur bauen, wenn Tristan es will; bis dahin keine Links in die Beschreibung.
- Eine Zeile im Google Sheet „MrB2Beast Videos“ für dieses Video, nur nach Rückfrage.

### 4. Newsletter

**Nicht senden ohne ausdrückliches OK von Tristan.** Vorher fragen, über welchen Weg (eigener Server-Job oder Brevo) und an wen (Lead-Magnet-Strecke oder reguläre Ausgabe).

### 5. Aufräumen

In Composio liegen eine alte DataForSEO-Verbindung (`dataforseo_erode-belter`, Fehler 40100) und ein unfertiger Eintrag (`neu-2026-11-28`). Nur auf Tristans OK entfernen.

## Regeln für diese Arbeit

- Mit Tristan auf Deutsch oder in ASD-STE100 Simplified Technical English sprechen. Inhalte für Video, Artikel und Newsletter bleiben Englisch.
- Jede Zahl mit Datum. Nichts erfinden: kein Zitat, keine Zahl, kein Link ohne Quelle.
- Keine Anschuldigungen ohne Beleg (z. B. keine „gekauften Sterne“). Fakten nennen, fair bleiben.
- Commits auf `claude/blissful-cori-a5o44u`, dann pushen. PR #1 bleibt Draft, nicht mergen.
- Nichts nach außen schicken (Newsletter, Posts, Kommentare, Issues) ohne Tristans OK.
