# CIN and LLPIN checker

A public web page that checks Indian company numbers (CINs) and LLP numbers (LLPINs). It is an assessment task and should look ready to go live on filesure.in.

Read `docs/plan.md` fully and look at every picture in `design/` before doing anything. The plan decides what to build. The pictures decide how it looks. If they disagree with each other or with the user, ask.

Commands: `npm run dev`, `npm test`, `npm run build`, `npm run preview`

## How we work

Build one part at a time. `git log` shows which parts are done.

1. At the start of a part, say in a few lines what you will do. Then do it.
2. At the end, run the tests and the production build, and try the result in a real browser if you can.
3. Then stop. Say what works, what you could not check, and give the user steps to check it, with what they should see.
4. Do not start the next part until the user says it is checked. If they report a problem, fix it and let them check again.

Rules for every part:

- Build only what the plan says. Ask before adding or changing something.
- Never guess a state code, company type or rule. If something is missing, say so.
- Never say something works unless you ran it. Show the test result.
- Check the current official docs before setting up or using a library.
- Keep the checking rules separate from the page, with no page code in `src/rules/`.
- Commit at the end of each part, after the user says it is checked, with a short clear message.
- Ask before creating anything public, pushing or deploying.
- Never write, edit or summarise anything in `ai-chats/`. The user exports the chats.

## Part 0: Setup

- React, TypeScript, Vite, Tailwind CSS and Vitest. This file, a git repository and an empty `ai-chats/`.
- **User checks:** the start page opens, the tests run, and a test export of the chat shows their messages in full.

## Part 1: The rules

- Code tables, cleaning, CIN rules, LLPIN rule and whole-list check, as in the plan.
- The rule tests from the plan, with every code in both tables and the lines below.
- A bare page with a text box and a plain list of results, only to try the rules. Part 2 replaces it.
- **User checks** by pasting these lines:

| Pasted line | Result |
| --- | --- |
| `L17110MH1973PLC019786` | Valid. Company, listed, public, Maharashtra, 1973 |
| `cin: u62013 mh2023 ptc411571` | Valid. Company, unlisted, private, Maharashtra, 2023 |
| `aaw4761` | Valid. LLP, shown as AAW-4761 |
| `U46909TS2025PTC194581` | Valid. Company, unlisted, private, Telangana, 2025 |
| `U65100MP2019PLN049726` | Valid. Company, unlisted, public (Nidhi), Madhya Pradesh, 2019 |
| `L85110KA1981PLC01311` | Not valid. A CIN has 21 characters. This has 20. The registration number should be 6 characters, not 5. |
| `L1711OMH1973PLC019786` | Not valid. The industry code (1711O) should be digits only. The letter O should probably be a zero. |
| `U72900XX2010PTC086596` | Not valid. XX is not a state code we recognise. |
| `L17110MH2031PLC019786` | Not valid. The year 2031 is in the future. |
| `AAA-123` | Not valid. An LLPIN is 3 letters and 4 digits, like AAA-1234. This has 3 letters and 3 digits. |
| `27AAPFU0939F1ZV` | Not valid. This looks like a GSTIN, not a CIN or LLPIN. |
| `Reliance Industries Limited` | Not valid. This is not a CIN (21 characters) or an LLPIN (like AAA-1234). |

## Part 2: The page

- Header, paste box, example button, clear button, detail panel, summary line and results, matching the light pictures.
- Works on a laptop and a phone. On a phone, results are cards and the detail opens under the card.
- Handles an empty box, wrong lines, one very long line, and "Show more" for a long list.
- No filters, search, CSV, copy, shortcuts or dark theme yet.
- **User checks:** the page beside the pictures, at laptop and phone width, empty, with the example, and with their own list.

## Part 3: Put it online

- When the user agrees, help create the public GitHub repository and connect it to Vercel. Give the steps only they can do.
- Check the live link after the first deployment.
- **User checks:** the link opens in a private window and on their phone, without signing in.

## Part 4: Working with results

- Filters with counts, search, the "Same as line 2" note, copy result, CSV download and the four keyboard shortcuts.
- Make the CSV safe as the plan describes, and test it.
- **User checks:** each filter, a search for `telangana`, a repeated number, the copied text, every shortcut, and the CSV in a spreadsheet.

## Part 5: Dark theme and very long lists

- Dark theme to match the dark pictures. Light is the default, and the choice is remembered.
- Web Worker for lists over 2,000 lines, using the same checking code. Ignore answers for text that has since changed.
- Measure 10,000 and 50,000 lines and show the times. Suggest a different limit if 50,000 is too slow.
- **User checks:** both themes on a laptop and phone, and a very long list pasted and then edited while it is being checked.

## Part 6: Final checks

- Playwright tests for the main path: paste, select a row, filter, search and download.
- Work through "Tests before going live" in the plan. Give a table of each item with passed, failed or needs the user.
- Check the network requests and show that no pasted number is sent anywhere.
- README: what it does, setup, structure, rules, sources for the codes, and known limits. Mark any code without a source.
- Remove code and packages that nothing uses.
- **User checks:** the README, the table, the page with a screen reader or keyboard only, and one person using it for the first time without help.

## Part 7: Submit

- Check the live link, the public repository and that `ai-chats/` holds a readable file for every chat. Say what is missing. Do not create or fix the chat files.
