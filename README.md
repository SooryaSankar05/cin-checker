# CIN and LLPIN checker

Paste a list of Indian company numbers (CINs) and LLP numbers (LLPINs), one per line. For each line, the page shows what the number means, or exactly what is wrong with it.

**Live page:** https://cin-checker-gamma.vercel.app

For a valid CIN it shows whether the company is listed, its type, state and year of incorporation. An LLPIN contains none of these, and the page says so. You can filter and search the results, copy one, or download the whole list as a CSV.

**It checks how a number is written, not whether the company exists or is active.** It does not contact the MCA register.

Pasted numbers stay in the browser. There is no server, sign-in or analytics. A number leaves the page only if you click "See record on FileSure".

## Setup

You need Node.js 22 (22.12 or newer), 24 or 26.

```
npm install
npm run dev        # start the page on your computer
npm test           # test the rules, search and CSV
npm run test:page  # test the page in a browser (needs Google Chrome)
npm run build      # make the production files in dist/
npm run preview    # open the production files
```

To run the page tests on a site that is already online, set `LIVE_URL` to its address.

## Structure

```
ai-chats/                unedited AI chat exports
design/                  pictures of the target design
docs/plan.md             the plan
docs/rules.md            the rules, with a source for each code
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

- "Valid" means correctly written, not registered.
- A new state or company type code shows as not valid until it is added to `src/rules/codes.ts`. Daman & Diu may already have one: no `DD` number after 2018 was found.
- A few older companies have a letter in the industry code, such as `U0111EMH1995PTC093411`. They show as not valid, because the rule is 5 digits. There were 37 in about 1.5 million real entries.
- At most 50,000 lines are checked at once, and the page says how many were left out. Pasting that many froze the page for about 1 second, and results took about 2 seconds, in Chrome on a Windows laptop. Phones are slower.
- A spreadsheet may drop the zeros at the start of an 8-digit DIN. They are in the CSV file itself.
- The page tests run in Chrome only. Safari and Firefox have not been tested.
