# Audit CIN checker plan

Open in Claude: <https://claude.ai/code/session_01DQNbs9i7MKNqYyQkNStezp>

## Human

u are a senior developer 
i want u to audict the plan
i have attached u two things 1 is the reference task is the actual one (this is the assesment that was asked to do), and the pdf is the one i created based on the reference

i want u to check if the plan is good or does it need any improvement or any removal of ideas or better approch 
before u give me an ans i want u to ask urself if it works and then tell me 
give me a sample ui aswell

## Assistant

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used mcp__memory__memory_list]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__guide]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used mcp__Firecrawl__firecrawl_search]_

_[Claude used mcp__Firecrawl__firecrawl_search]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used mcp__Firecrawl__firecrawl_search]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__claude-artifacts__create_from_type]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used Bash]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used WebSearch]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used Bash]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__Claude_Docs__batch]_

_[Claude used mcp__memory__memory_write]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__memory__memory_append]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

Your plan is good and worth building, but fix three things first and cut about a third of the features.

**Fix**
1. **Code tables.** The plan never lists the state codes, and an ordinary state list would reject real companies. For example, PN (Pune) and TZ (Coimbatore) are real codes, and they cover 4% of the 1.5 million real CINs I tested.
2. **Statuses.** The task asks "valid or not", but the plan has five overlapping statuses. Use Valid and Not valid, with the exact reason.
3. **Style.** The task says to design it for filesure.in. That site uses purple, dark navy and the Geist font, not your navy, green and Inter.

**Remove:** dark theme, detail panel, keyboard shortcuts, search box, Web Worker and the later MCA lookup. Link each valid number to its FileSure page instead, which already works.

**Biggest risk:** AI steering is 35 of 100 points, and the plan barely covers it. Before building, check that you can export this chat as Markdown. I haven't confirmed that you can.

**Does it work?** I ran my proposed rules on those real CINs, and they rejected only 67, mostly for impossible years like 9999. The same data helped me build the code tables, so this doesn't prove every code. I also didn't find an official government code list.

The [sample UI](https://claude.ai/artifact/U7G5kiGmFU6URqvBbWpP65) has laptop and phone versions. Press Play and paste your own numbers to try it. I haven't tested its CSV download button. The [full audit](https://claude.ai/artifact/QXJyZondMxtfDi2QedofBm) has the keep, change and remove table, the code list and the build order.

Tell me which changes you accept or reject, and why. The reviewers will read those decisions in your chats.

_[Claude used Skill]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Firecrawl__firecrawl_scrape]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__memory__memory_write]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

The sample UI is redesigned, and all six features stay in the plan. You can open it and paste your own numbers.

- **New look:** picking a number splits it into large labelled parts, with any mistake marked in coral. It has light and dark themes and a phone layout.
- **Colours:** I used the ui-ux-pro-max skill for the layout and style, but kept FileSure's own purple, navy and font instead of the ones it suggested, because the task says it should look at home on filesure.in.
- **Not visible yet:** the Web Worker isn't in the sample because it changes nothing you can see. The MCA lookup is only a "Registration not checked here" note and a link to FileSure.
- **Checked in a desktop browser:** search, shortcuts, copy, CSV download, a 10,000-line paste, and screen widths from 320 to 1280 pixels all worked. I haven't tried it on a real phone or with a screen reader.

Are you happy with the audit's other three changes: fuller state and company-type codes, only "Valid" and "Not valid" as results, and FileSure styling? The sample already uses them.

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used ToolSearch]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used Bash]_

_[Claude used mcp__hearthbot__read_messages_by_id]_

Plant the outline, and read the sources.

_[Claude used mcp__Claude_Docs__batch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__batch]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__memory__memory_append]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

The complete plan is ready: [FileSure CIN & LLPIN Checker: complete plan](https://claude.ai/artifact/LcowTHxRpb4p9M1spGR8ym). It replaces your 15-page PDF and keeps all six features you chose.

It covers the validation rules with every state and company-type code, the exact error messages, each screen, how the code is organised, the tests, the build order and what to submit.

- **Your yes or no:** the plan assumes the fuller code tables, only "Valid" and "Not valid" as results, and FileSure's colours and font. These are marked as not confirmed at the top.
- **My proposal:** a limit of 50,000 lines per list. It hasn't been tested yet.
- **Do this before building:** export one of these chats as Markdown and check that your messages are complete. AI steering is 35 of the 100 points, and a chat they can't read counts as not sent.

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Firecrawl__firecrawl_search]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__export]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

_[Claude used Bash]_

_[Claude used mcp__memory__memory_str_replace]_

_[Claude used mcp__hearthbot__update_progress_checklist]_

The prompt is ready. It builds the plan in eight parts (0 to 7). After each one, Claude Code stops, tells you what to check, and waits for your go-ahead.

**To start**
1. Unzip [cin-checker-start.zip](/mnt/project-files/claude-code/cin-checker-start.zip). It holds the plan and pictures of the design, because Claude Code hasn't seen these chats.
2. Open Claude Code in the `cin-checker` folder.
3. Paste everything from [claude-code-prompt.md](/mnt/project-files/claude-code/claude-code-prompt.md).

**After each part**
1. Do the "I check" step. Part 1 has 12 numbers to paste, each with the exact result you should see. I ran all 12 through the rules I tested earlier.
2. Reply in your own words with what you tried and what you want changed, or say it's checked and to go on. AI steering is worth 35 points, and reviewers read these chats to judge it.
3. Type `/export ai-chats/part-0.md`, with a new number each time. Open the file and check that your messages are complete. The [Claude Code docs](https://code.claude.com/docs/en/commands) say this saves the chat as plain text.

I haven't run the prompt in Claude Code myself. Your three confirmed choices are now marked in the [plan](https://claude.ai/artifact/LcowTHxRpb4p9M1spGR8ym).
