# CIN and LLPIN checker

Checks Indian company numbers (CINs) and LLP numbers (LLPINs) in bulk. Paste a list, one number per line, and see what each one means or exactly what is wrong with it.

**[Open the live page](https://cin-checker-gamma.vercel.app)** · [Rules and sources](docs/rules.md) · [Plan](docs/plan.md)

![The checker on a laptop: a pasted list, the first number explained part by part, and a table of results](docs/images/laptop-light.png)

It is made for chartered accountants, company secretaries, lawyers and compliance teams who need to check numbers from clients, contracts and due-diligence lists.

> **"Valid" means correctly written, not registered.** The page does not contact the MCA register, so it cannot tell you whether a company exists or is active.

## Features

- **Clear explanations.** Each number is split into labelled parts: listing, state, year, company type and more. The wrong characters are highlighted, with a plain reason.
- **Forgiving input.** Lower case, spaces, list numbers and labels such as "CIN:" are all accepted.
- **Tools for long lists.** Filters, search, notes on repeated numbers, and a CSV download that is safe to open in a spreadsheet. Up to 50,000 lines at once.
- **Private.** Checking happens in the browser. There is no server, sign-in or analytics, and a number leaves the page only if you click "See record on FileSure".
- **Laptop and phone.** Layouts for both, light and dark themes, and keyboard shortcuts.

| Dark theme, with a wrong number selected | On a phone |
| --- | --- |
| <img src="docs/images/laptop-dark.png" alt="The dark theme, with the short registration number of line 5 marked as wrong" width="620"> | <img src="docs/images/phone-light.png" alt="The phone layout, with the first result opened as a card" width="200"> |

## Getting started

You need Node.js 22 (22.12 or newer), 24 or 26.

```bash
git clone https://github.com/SooryaSankar05/cin-checker.git
cd cin-checker
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the page on your computer |
| `npm test` | Tests the rules, search and CSV |
| `npm run test:page` | Tests the page in a browser. Needs Google Chrome |
| `npm run build` | Makes the production files in `dist/` |
| `npm run preview` | Opens the production files |

To run the page tests on a site that is already online, set `LIVE_URL` to its address.

## Project structure

```
ai-chats/                unedited AI chat exports
design/                  pictures of the target design
docs/plan.md             the plan
docs/rules.md            the rules, with a source for each code
docs/images/             the screenshots in this file
src/
  rules/                 the checking rules, with no page code
    codes.ts             state and company type tables
    clean.ts             tidies one pasted line
    cin.ts, llpin.ts     the rules for each kind of number
    checkList.ts         checks a whole list and notes repeats
    worker.ts            runs checkList in a Web Worker
  components/            the parts of the page
  useCheckedList.ts      checks the text directly, or in the worker when it is long
  filter.ts, csv.ts      filters, search and CSV
  App.tsx                puts the page together
tests/                   *.test.* for the code, page.spec.ts for the page
```

Built with React, TypeScript, Vite and Tailwind CSS. Tested with Vitest and Playwright.

## Rules

Before checking, each line is tidied: capitals, spaces, punctuation, list numbers and a "CIN:" or "LLPIN:" label do not matter. Blank lines are skipped, but line numbers stay the same.

**CIN:** 21 characters, such as `L17110MH1973PLC019786`.

| Part | Example | Rule |
| --- | --- | --- |
| Listing | L | L is listed, U is unlisted |
| Industry code | 17110 | 5 digits, shown without a meaning |
| State | MH | One of 42 known codes |
| Year | 1973 | 1850 to the current year |
| Company type | PLC | One of 13 known codes |
| Registration number | 019786 | 6 digits |

**LLPIN:** 3 letters and 4 digits, such as `AAA-1234`, with or without the hyphen.

An unknown code is always an error and is never guessed. A GSTIN, PAN, DIN or FCRN is recognised and named, but is not valid here.

## Sources for the codes

No official government list of the state and company type codes was found. All 55 codes are backed by a real company number, listed in [docs/rules.md](docs/rules.md). They come from:

- [Company data to March 2015](https://github.com/deshetti/companymasterdata) and [later data for some states](https://github.com/Soumiksb06/Statewise-business-comparison-and-forecast): 51 codes
- FileSure listings: `LH`, `OD`, `TS` and `UT`

**Without an official source:** the LLPIN rule. It comes from the task's example, and FileSure's listings use the same form.

## Known limits

- A new state or company type code shows as not valid until it is added to `src/rules/codes.ts`. Daman & Diu may already have one: no `DD` number after 2018 was found.
- A few older companies have a letter in the industry code, such as `U0111EMH1995PTC093411`. They show as not valid, because the rule is 5 digits. There were 37 in about 1.5 million real entries.
- At most 50,000 lines are checked at once, and the page says how many were left out. Pasting that many froze the page for about 1 second, and results took about 2 seconds, in Chrome on a Windows laptop. Phones are slower.
- A spreadsheet may drop the zeros at the start of an 8-digit DIN. They are in the CSV file itself.
- The page tests run in Chrome only. Safari and Firefox have not been tested.
