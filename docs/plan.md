# CIN & LLPIN checker: plan

One public page where someone pastes CINs and LLPINs and sees at once what each means, or exactly what is wrong with it. Pictures of the target design are in `design/`.

## What the page does

Someone pastes a list, one number per line, and results appear straight away. There is no sign-in and no Validate button.

The users are chartered accountants, company secretaries, lawyers, compliance teams and business owners. They check numbers from clients, contracts and due-diligence lists before using them.

For each line the page shows:

- **Valid or Not valid**, and exactly what is wrong
- **Company or LLP**
- **Listed or unlisted**
- **State**
- **Year of incorporation**
- **Company type**, such as private, public, one person company or government company

An LLPIN contains no state, year or type. The page says so instead of leaving blanks.

**What it cannot tell you:** whether the company exists or is active, or its name. The page checks how a number is written, not the MCA register. It says this once above the results and never uses the words “MCA verified”.

## Validation rules

CINs and LLPINs have separate rules. An unknown code is always an error and is never guessed.

### Clean each line first

- Ignore blank lines, but keep the original line numbers.
- Accept lower case, inner spaces, a “CIN:” or “LLPIN:” label, list numbers such as “1.”, and stray punctuation.
- Accept an LLPIN with or without its hyphen, and show it as AAA-1234.
- Keep the original text for the CSV.

### CIN: 21 characters

Example: L17110MH1973PLC019786

| Position | Part | Example | Rule |
| --- | --- | --- | --- |
| 1 | Listing | L | L is listed, U is unlisted |
| 2–6 | Industry code | 17110 | 5 digits, shown without a meaning |
| 7–8 | State | MH | Must be in the state table |
| 9–12 | Year | 1973 | 1850 to the current year |
| 13–15 | Company type | PLC | Must be in the type table |
| 16–21 | Registration number | 019786 | 6 digits |

The industry code gets no meaning because it depends on which edition of the code list was used.

### LLPIN: 3 letters and 4 digits

Example: AAA-1234. No other information is read from it.

### State codes

| Code | State | Code | State |
| --- | --- | --- | --- |
| AN | Andaman & Nicobar | MH | Maharashtra |
| AP | Andhra Pradesh | ML | Meghalaya |
| AR | Arunachal Pradesh | MN | Manipur |
| AS | Assam | MP | Madhya Pradesh |
| BR | Bihar | MZ | Mizoram |
| CH | Chandigarh | NL | Nagaland |
| CT | Chhattisgarh | OD, OR | Odisha |
| DD | Daman & Diu | PB | Punjab |
| DL | Delhi | PN | Maharashtra (Pune) |
| DN | Dadra & Nagar Haveli | PY | Puducherry |
| GA | Goa | RJ | Rajasthan |
| GJ | Gujarat | SK | Sikkim |
| HP | Himachal Pradesh | TG, TS | Telangana |
| HR | Haryana | TN | Tamil Nadu |
| JH | Jharkhand | TR | Tripura |
| JK | Jammu & Kashmir | TZ | Tamil Nadu (Coimbatore) |
| KA | Karnataka | UP | Uttar Pradesh |
| KL | Kerala | UR, UT | Uttarakhand |
| LD | Lakshadweep | WB | West Bengal |
| LH | Ladakh |  |  |

CG and DH are left out until a real CIN is found that uses them.

### Company types

| Code | Shown as |
| --- | --- |
| PTC | Private |
| PLC | Public |
| OPC | One person company |
| NPL | Section 8 (not for profit) |
| GOI | Central government company |
| SGC | State government company |
| FTC | Private, foreign subsidiary |
| FLC | Public, foreign subsidiary |
| ULT | Private, unlimited liability |
| ULL | Public, unlimited liability |
| GAT | Private, limited by guarantee |
| GAP | Public, limited by guarantee |
| PLN | Public (Nidhi) |

### Messages for wrong lines

Every problem in a line is listed, and the bad characters are highlighted inside the number.

| Problem | Message |
| --- | --- |
| Wrong length | A CIN has 21 characters. This has 20. The registration number should be 6 characters, not 5. |
| Wrong first letter | The first character should be L (listed) or U (unlisted), not X. |
| Letter among digits | The industry code (1711O) should be digits only. The letter O should probably be a zero. |
| Unknown state | XX is not a state code we recognise. |
| Future year | The year 2031 is in the future. |
| Year before 1850 | The year 1200 is too early for a company. |
| Unknown type | ABC is not a company type we recognise. |
| Short LLPIN | An LLPIN is 3 letters and 4 digits, like AAA-1234. This has 3 letters and 3 digits. |
| Another kind of number | This looks like a GSTIN, not a CIN or LLPIN. (Also PAN, DIN and FCRN.) |
| Anything else | This is not a CIN (21 characters) or an LLPIN (like AAA-1234). |

### Other kinds of number

| Number | Looks like |
| --- | --- |
| GSTIN | 15 characters, such as 27AAPFU0939F1ZV |
| PAN | 5 letters, 4 digits, 1 letter |
| DIN, the number for a director | 8 digits |
| FCRN, the number for a foreign company | F and 5 digits |

### Example list

“Try an example” fills the box with these lines:

```
L17110MH1973PLC019786
U62013MH2023PTC411571
aaw4761
U46909TS2025PTC194581
L85110KA1981PLC01311
U72900XX2010PTC086596
AAA-123
U62013MH2023PTC411571
27AAPFU0939F1ZV
```

### Where the codes come from

No official government list was found. These sources show the codes in use:

- [Company data to March 2015](https://github.com/deshetti/companymasterdata) and [later data for some states](https://github.com/Soumiksb06/Statewise-business-comparison-and-forecast)
- FileSure listings for [Telangana](https://www.filesure.in/search?state=Telangana), [Ladakh](https://www.filesure.in/search?state=Ladakh), [Odisha](https://www.filesure.in/search?state=Orissa) and [Uttarakhand](https://www.filesure.in/search?state=Uttarakhand)
- [Chhattisgarh companies registered in 2025](https://corpintel.io/companies-under-roc-chhattisgarh)

## Screens and behaviour

Everything is on one page. The pictures in `design/` show the layout.

### Features

| Feature | How it works |
| --- | --- |
| Paste box | Large box labelled “Your numbers, one per line”, with Clear list. Results update while typing |
| Example | “Try an example” fills the box on a first visit with a mix of valid and wrong lines |
| Detail panel | Splits the selected number into large labelled parts, marks faults and sums it up in one sentence |
| FileSure link | “See record on FileSure” opens the matching page on filesure.in for a valid number |
| Copy result | Copies the number, result and sentence, then says “Copied” |
| Summary | One line, such as “4 of 9 need fixing” |
| Filters | All, Not valid, Valid and Repeats, each with its count |
| Search | Finds any number, state, company type or kind |
| Repeats | Every line stays in the list. A repeated valid number gets the note “Same as line 2” |
| CSV download | Always the whole list, whatever filter is on: line, pasted text, number, valid, problem, kind, listed, type, state, year and repeat |
| Dark theme | Light by default, with a button in the header. The choice is remembered |

### Keyboard shortcuts

A Shortcuts button in the header lists them.

| Key | Action |
| --- | --- |
| / | Go to search |
| ↑ ↓ | Move between rows |
| Ctrl + Enter (⌘ + Enter on a Mac) | Go to the first problem |
| Esc | Clear the search |

### Laptop and phone

- **Laptop:** the paste box and detail panel sit side by side, with the results table below.
- **Phone:** everything stacks. Each result is a card, and its detail opens under it. Nothing scrolls sideways, and the Shortcuts button is hidden.

### Every state

| State | What people see |
| --- | --- |
| Empty | The paste box, the example button and an example number explained. No “0 results” |
| Some lines wrong | The summary counts them, each row gives its reason, and no line disappears |
| Everything valid | “All 9 look right” |
| Very long line | Shortened on screen with “…”, and complete in the CSV |
| Very long list | 50 rows first, then “Show more”. Filters, search and CSV still cover the whole list |
| Still checking | “Checking 20,000 lines…” while the Web Worker runs. The page stays usable |
| Over the limit | A message gives the limit and says how many lines were not checked |
| No match | “No numbers match” with a button to show all numbers |
| Copy blocked | The button says the browser blocked it |

## Look and wording

The page should look like another tool on filesure.in: white, calm and precise, with one dark panel that draws the eye.

| Element | Choice |
| --- | --- |
| Main colour | #864D94, FileSure’s darker purple. The brighter #A860B9 is slightly too faint behind small white text |
| Text and detail panel | Navy #192839 |
| Background | White, with a pale purple band and faint plus-sign grid behind the heading, as on filesure.in |
| Results | Green for valid and red for not valid, always with an icon and a word |
| Type | Geist for text and Geist Mono for the numbers |
| Controls | At least 44 pixels tall, with a visible focus outline |
| Motion | Only a quick row highlight, switched off for people who prefer less motion |

Use plain words. Say “Not valid”, not “Format invalid”. Each message names the part that is wrong and what it should be.

The note under the paste box reads: “Your list stays in this browser. Nothing is uploaded.”

## How it is built

The page is a static site with no server, database or accounts. Pasted numbers never leave the browser unless someone clicks a FileSure link.

```
paste box
  -> clean and split into lines
  -> CIN rules | LLPIN rule | other numbers (GSTIN, PAN, DIN, FCRN)
  -> results, with repeats noted
  -> table and cards | detail panel | CSV download
```

The checking steps run in a Web Worker for lists above 2,000 lines.

| Part | Choice |
| --- | --- |
| Page | React and TypeScript, built with Vite |
| Styling | Tailwind CSS, with light and dark colours set once as variables |
| Icons | Lucide |
| Tests | Vitest for the rules, Playwright for the page |
| Hosting | Vercel, deployed from the public GitHub repository |

### Files

```
ai-chats/            unedited chat exports
docs/rules.md        the rules, with a source for each code
src/
  rules/
    codes.ts         state and company type tables
    clean.ts         tidy one pasted line
    cin.ts           CIN rules
    llpin.ts         LLPIN rule
    checkList.ts     whole list: lines, repeats, results
    worker.ts        runs checkList in a Web Worker
  components/        PasteBox, Detail, Results, Filters, Header
  csv.ts
  App.tsx
tests/
README.md
```

The rules know nothing about the page. They take text and return results, so they can be tested alone and reused on filesure.in.

### One result

Every screen and the CSV read the same result: line number, pasted text, cleaned number, valid or not, errors, positions of the bad characters, and the line it repeats. Valid results add kind, listing, state, year and type.

### Very long lists

- Up to 2,000 lines are checked directly. Longer lists go to the Web Worker, using the same `checkList` code.
- If the text changes while the worker is busy, its old answer is ignored.
- Start with a limit of 50,000 lines. This number is a proposal, so test it on a phone before showing it.
- In the sample, a 10,000-line paste took about 0.2 seconds on a desktop browser without a worker.

### Privacy and safety

- No analytics, session recording or error reporting that could carry a pasted number.
- Host the fonts on the site itself, so the page makes no requests to other companies.
- Keep the list in memory only. The theme choice is the only thing saved in the browser.
- Show pasted text as plain text, never as HTML.
- In the CSV, quote every value and add an apostrophe before any that starts with =, +, - or @. A spreadsheet then cannot run it as a formula.

## Tests before going live

### Rules, run automatically

- [ ] Every state code and company type is accepted, and unknown ones are rejected
- [ ] CINs of 20 and 22 characters, and a wrong character in each of the six parts
- [ ] Years before 1850 and after the current year
- [ ] LLPINs with and without the hyphen, too short and too long
- [ ] Lower case, spaces, labels, list numbers, blank lines and repeats
- [ ] GSTIN, PAN, DIN, FCRN, a web address, a company name and a 5,000-character line
- [ ] CSV values with commas, quotes, line breaks and a leading =
- [ ] The Web Worker returns the same results as the direct check

### The page, on the live link

- [ ] Opens in a private window without signing in
- [ ] Paste, filter, search, copy, CSV, shortcuts and both themes work
- [ ] Nothing scrolls sideways from 320 to 1280 pixels wide
- [ ] Works on a real phone, including pasting and opening a detail
- [ ] Works with the keyboard alone and with a screen reader
- [ ] 10,000 lines and 50,000 lines do not freeze the page
- [ ] The browser’s network list shows no pasted number being sent
- [ ] Someone who has never seen the page can use it without help

The draft rules have already been run on 1,528,249 real CINs and rejected 67, mostly for impossible years such as 9999. The same data helped build the code tables, so this is not independent proof.

## Later: MCA lookup

The second phase would show whether a number is registered, with the company’s name and current status. It is not needed for the submission.

- It needs a data source that allows automated use. Check its terms, limits, cost and how fresh the data is.
- Do not scrape the MCA site or work around its controls.
- It would need a small server, so the privacy note must change before launch.
- The answer goes in the detail panel, where the first version says “Registration not checked here.” It stays separate from Valid and Not valid.

## Open risks

| Risk | What to do |
| --- | --- |
| No official list of state and company type codes was found | Record a source for each code, and state the limit in the README |
| The LLPIN rule comes from the task’s example, not an MCA document | Look for an official rule before coding, and add any exceptions |
| DN and DD may have a new code since the two territories merged | Check recently registered companies there |
| People may read “Valid” as “registered” | Keep the note above the results and the FileSure link |

## Design values

| Variable | Light | Dark |
| --- | --- | --- |
| Page background | #FFFFFF | #0F1822 |
| Heading band | #FAF6FB | #131F2B |
| Plus-sign grid | #E6D5EA | #2C3546 |
| Cards | #FFFFFF | #172431 |
| Text | #192839 | #F1F4F7 |
| Quiet text | #545F6B | #AEB9C4 |
| Card border | #E3E6EA | #2A3947 |
| Input and button border | #8D97A2 | #66778A |
| Main button | #864D94 with white text | #D3A0DF with #1D1022 text |
| Selected row | #F4EAF6 | #33283F |
| Valid, text on background | #17633E on #E5F4EC | #83D9AC on #153A2B |
| Not valid, text on background | #A3241B on #FCE9E7 | #FFABA3 on #47211F |
| Detail panel | #192839 | #1E2F41 |
| Fault in the detail panel | #FFB3AC | #FFB3AC |

- Page width up to 1240px. Heading 44px on a laptop and 32px on a phone.
- The paste box and detail panel sit side by side above 960px. The table becomes cards at 820px and below.
- The FileSure link is `https://www.filesure.in/company/x/` followed by the CIN or LLPIN. Show it only for valid numbers.
- For an LLPIN, the detail panel shows two parts, the 3 letters and the 4 digits. It says: “An LLPIN does not contain a state, year or type. LLPs are not listed.”
