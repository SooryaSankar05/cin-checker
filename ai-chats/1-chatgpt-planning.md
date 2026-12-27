> Exported with **GPTAha Free**. [Remove watermark & unlock unlimited exports →](https://www.gptaha.com/pricing?utm_source=export_watermark)

# CIN Checker Plan

**User:**

You are a senior product engineer who has built tools for Indian CAs and lawyers, and knows MCA company data (CIN and LLPIN) well.



TASK

## build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.





i want u to go through the Task

lets plan on the idea to develop this task u come up with an idea and then lets disscuss and finalize the idea

---

**Assistant:**

# CIN & LLPIN Checker — Product Planning

My recommendation is to build this as a **professional MCA identity validation tool**, not just a form that checks whether someone entered 21 characters.

The objective should be to make it look and behave like a real product that an Indian CA, company secretary, lawyer, or business owner would use in their daily work.

Let's finalize the product concept and architecture before writing code.

## 1. The product idea

<box border radius="2xl" gap={3} padding={3}>
  <row align="center" justify="between">
    <box gap={1}>
      <title size="2xl">FileSure</title>
      <text color="secondary" size="xs">CORPORATE IDENTITY VALIDATOR</text>
    </box>
    <badge color="success">Product concept</badge>
  </row>
  <title size="2xl" weight="semibold">CIN & LLPIN Checker</title>
  Validate Indian corporate identities. Decode company details. Identify incorrect entries.
  <box background="surface-secondary" radius="lg" padding={3} gap={2}>
    **Enter CINs or LLPINs**

    <box background="surface" border radius="md" padding={3} gap={2}>
      <text color="secondary" size="xs">ONE IDENTIFIER PER LINE</text>
      <text tabularNums> L17110MH1973PLC019786

AAA-1234

U72900TN2020PTC123456</text>
    </box>
    <row justify="between">
      <text color="secondary" size="xs">3 identifiers detected</text>
      <text color="secondary" size="xs">Bulk validation</text>
    </row>
    <box background="#176B55" radius="md" padding={3} align="center">
      <text color="#FFFFFF" weight="semibold">Validate identifiers →</text>
    </box>
  </box>
  <divider color="subtle"/>
  <grid columns={3} gap={2}>
    <grid-item>
      <title size="xl" color="success" tabularNums>2</title>
      <caption>Valid</caption>
    </grid-item>
    <grid-item>
      <title size="xl" color="danger" tabularNums>1</title>
      <caption>Invalid</caption>
    </grid-item>
    <grid-item>
      <title size="xl" tabularNums>3</title>
      <caption>Total</caption>
    </grid-item>
  </grid>
  <text color="secondary" size="xs">Illustrative product mockup, not a functioning validator.</text>
</box>

The product should have three main characteristics:

1. **Accurate:** Understand CIN and LLPIN structures and their individual rules.
2. **Fast:** Validate hundreds of identifiers in one submission.
3. **Professional:** Give users understandable results, not cryptic error messages.

## 2. The features I would build

I would divide the product into five modules.

| Module | Function |
|---|---|
| Smart input | Paste multiple CINs and LLPINs |
| Validation engine | Check format, structure and invalid characters |
| Identity decoder | Extract information encoded in identifiers |
| Results dashboard | Show decoded information and errors |
| Export system | Download results as CSV |

### A. Smart input

- One identifier per line.
- Automatically detect CIN versus LLPIN.
- Ignore blank lines.
- Remove accidental surrounding whitespace.
- Detect duplicate entries.
- Support large input lists.
- Provide sample identifiers.

### B. Validation engine

This is the most important part.

For CIN, we should validate:
- Exactly 21 characters.
- Listing status character.
- Industry/activity code.
- State code.
- Incorporation year.
- Company category.
- Registration number.
- Company suffix.

For LLPIN, we need a separate validation strategy. We should not incorrectly apply CIN rules to LLPINs.

### C. Identity decoder

For every valid identifier, display:

- Identifier type.
- Listed/unlisted status (where applicable).
- State.
- Incorporation year.
- Company type.
- Decoded registration details.

### D. Error intelligence

Instead of displaying a generic `Invalid CIN`, explain the problem.

Examples:

| Input problem | Error message |
|---|---|
| Incorrect length | CIN must contain exactly 21 characters |
| Invalid state code | Unrecognized state code |
| Invalid year | Incorporation year is malformed |
| Invalid listing character | Expected L or U |
| Invalid company category | Unrecognized company category |

We should distinguish between a malformed identifier and an identifier that is structurally valid but whose actual MCA registration cannot be verified.

### E. Export

- Export all results to CSV.
- Preserve original input.
- Include validation status and decoded fields.
- Include exact error descriptions.

---

## 3. Important research findings: CIN and LLPIN

I checked the available government documentation and MCA resources. There is one important architectural decision here.

### CIN structure

According to the Ministry of Statistics and Programme Implementation's CIN documentation, the 21-character CIN has six components. <Cite refs={["turn757209search36","turn757209search39"]}/>

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">CIN anatomy</title>
  <grid columns={6} gap={1}>
    {#each [{v:"L",c:"#2563EB",d:"Listing"},{v:"17110",c:"#0D9488",d:"Industry"},{v:"MH",c:"#D97706",d:"State"},{v:"1973",c:"#7C3AED",d:"Year"},{v:"PLC",c:"#DB2777",d:"Type"},{v:"019786",c:"#64748B",d:"ROC no."}] as p}
      <grid-item>
        <box background={p.c} radius="sm" padding={1} align="center">
          <title color="#FFFFFF" size="lg">{p.v}</title>
        </box>
        <caption textAlign="center">{p.d}</caption>
      </grid-item>
    {/each}
  </grid>
  <text color="secondary" size="xs">Example: L17110MH1973PLC019786</text>
</box>

| Position | Length | Meaning |
|---|---:|---|
| 1 | 1 | L = Listed, U = Unlisted |
| 2–6 | 5 | Industry code |
| 7–8 | 2 | State code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company category |
| 16–21 | 6 | ROC registration number |

### LLPIN structure

An LLPIN is fundamentally different from a CIN.

- It identifies a Limited Liability Partnership.
- It does not encode the state, incorporation year, listing status or company type in the same way as a CIN.
- Its commonly used representation is three letters followed by four digits, with a hyphen separating them (for example, `AAA-1234`). <Cite refs={["turn757209search3","turn757209search4"]}/>

**This means we need two independent parsers.** Trying to decode LLPIN using CIN logic would produce incorrect results.

### A critical distinction: structural validity vs MCA verification

Suppose someone enters:

`U12345TN2024PTC123456`

It might satisfy the CIN's structural rules. That does not prove MCA has actually issued that CIN.

I recommend showing two separate concepts:

- **Format validation:** Does the identifier follow the expected structure?
- **Registry verification:** Does the identifier correspond to an actual MCA record?

We should not claim live MCA verification unless we have a legitimate, reliable registry-data source or API.

This distinction will improve the technical credibility of the project.

---

## 4. My proposed system architecture

I recommend a lightweight, client-side application initially.

<box border radius="lg" padding={3} gap={2}>
  <box background="surface-secondary" padding={3} radius="md" align="center">
    **React + TypeScript frontend**
    <caption>Input, dashboard, results, export</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box border padding={3} radius="md" align="center">
    **Input normalization**
    <caption>Trim spaces · remove duplicates · detect identifier type</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <grid columns={2} gap={2}>
    <grid-item>
      <box background="rgba(13,148,136,0.10)" padding={3} radius="md" align="center">
        **CIN parser**
        <caption>21-character validation and decoding</caption>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(37,99,235,0.10)" padding={3} radius="md" align="center">
        **LLPIN parser**
        <caption>LLPIN pattern validation</caption>
      </box>
    </grid-item>
  </grid>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box border padding={3} radius="md" align="center">
    **Validation result engine**
    <caption>Valid · Invalid · Unsupported · Detailed errors</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" padding={3} radius="md" align="center">
    **Results dashboard + CSV export**
  </box>
</box>

**Recommended stack**

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Icons | Lucide |
| Validation | Custom TypeScript modules |
| Testing | Vitest |
| Deployment | Vercel |
| Repository | GitHub |

Why client-side?

- No database required.
- No backend hosting cost.
- Faster processing.
- User identifiers remain in the browser.
- Easier to deploy and maintain.

We can introduce a backend later if genuine MCA data integration becomes available.

---

## 5. UI design direction

I would avoid the typical student-project appearance with excessive gradients, oversized headings and unnecessary animations.

The target should be a professional legal-tech/fintech interface.

<grid columns={2} gap={2}>
  <grid-item>
    <AsyncImage query="professional SaaS financial dashboard light theme minimal white navy green typography" aspectRatio="5:4" width="100%"/>
    **Light theme**

    <caption>Primary theme. White surfaces, dark text, subtle borders.</caption>
  </grid-item>
  <grid-item>
    <AsyncImage query="professional fintech SaaS dashboard dark theme clean minimal navy interface" aspectRatio="5:4" width="100%"/>
    **Dark theme**

    <caption>Optional secondary theme.</caption>
  </grid-item>
</grid>

My proposed visual language:

- Background: soft off-white.
- Primary: deep navy.
- Accent: professional green.
- Valid: green.
- Invalid: red.
- Warning: amber.
- Typography: Inter.
- Rounded cards, subtle borders and consistent spacing.

The interface should be responsive, with a stacked mobile layout and a proper results table on desktop.

## 6. Features that can help us score higher

I would add these features beyond the minimum requirements.

| Feature | Priority | Why |
|---|---|---|
| Bulk validation | Must-have | Core requirement |
| Detailed error explanations | Must-have | Demonstrates validation quality |
| CIN decoding | Must-have | Core requirement |
| LLPIN detection | Must-have | Core requirement |
| CSV export | Must-have | Practical professional workflow |
| Duplicate detection | High | Useful for CA workflows |
| Copy individual results | High | Saves time |
| Search/filter results | High | Useful for large batches |
| Summary statistics | High | Improves dashboard |
| Dark mode | Medium | Presentation |
| Sample data button | Medium | Better first-time experience |
| Keyboard shortcuts | Low | Extra polish |

### A feature I particularly recommend: CIN Decoder

When a user clicks a valid CIN in the results table, open a detail panel showing exactly how the CIN was interpreted.

For example:

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **CIN breakdown**
    <badge color="success">Format valid</badge>
  </row>
  <title size="xl" tabularNums>L17110MH1973PLC019786</title>
  {#each [{a:"L",b:"Listing status",c:"Listed"},{a:"17110",b:"Industry code",c:"Industry classification code"},{a:"MH",b:"State",c:"Maharashtra"},{a:"1973",b:"Incorporation year",c:"1973"},{a:"PLC",b:"Company category",c:"Public limited company"},{a:"019786",b:"ROC registration",c:"Registration number"}] as x}
    <row align="center" justify="between">
      <box gap={0}>
        **{x.b}**
        <caption>{x.c}</caption>
      </box>
      <title size="lg" tabularNums>{x.a}</title>
    </row>
    <divider color="subtle"/>
  {/each}
  <caption color="secondary">Illustrative decoding. The CIN alone does not establish current registry status.</caption>
</box>

This makes the tool more than a regex checker.

---

## 7. How I would approach development

I suggest four development phases.

<list connector="solid" marker="number" gap={3}>
  <list-item>
    **Phase 1 — Research and validation rules**

    Establish CIN patterns, LLPIN patterns, state codes, ownership codes and error classifications. Create test cases.
  </list-item>
  <list-item>
    **Phase 2 — Core application**

    Build parsers, normalization, validation engine and decoding logic.
  </list-item>
  <list-item>
    **Phase 3 — UI and user experience**

    Build the landing page, input area, results dashboard, detail panel, responsive design and CSV export.
  </list-item>
  <list-item>
    **Phase 4 — Testing and deployment**

    Test edge cases, large inputs, mobile screens, accessibility and browser compatibility. Push to GitHub and deploy on Vercel.
  </list-item>
</list>

## 8. Let's finalize three important product decisions

Before we start coding, I want to settle these decisions.

{@body const [verification,setVerification] = DIL.useState("structural")}
{@body const [design,setDesign] = DIL.useState("professional")}
{@body const [scope,setScope] = DIL.useState("enhanced")}
<box border radius="xl" padding={3} gap={3}>
  **1. How should verification work?**

  <radio-group direction="col" value={verification} onChange={setVerification}>
    <radio value="structural">
      **A. Structural validation (recommended for MVP)**

      <caption>Validate identifier format and decode its embedded information. No claim of actual MCA registration.</caption>
    </radio>
    <radio value="registry">
      **B. Structural + MCA registry lookup**

      <caption>Attempt to verify actual company/LLP records using an available legitimate data source. Requires additional research and integration.</caption>
    </radio>
  </radio-group>
  <divider color="subtle"/>
  **2. What design direction?**

  <radio-group direction="col" value={design} onChange={setDesign}>
    <radio value="professional">**A. Professional legal-tech** — clean, minimal, white and navy, green accents.</radio>
    <radio value="modern">**B. Modern SaaS** — more visual, colourful dashboard, richer interactions.</radio>
    <radio value="enterprise">**C. Enterprise fintech** — dense information, compact tables, serious corporate appearance.</radio>
  </radio-group>
  <divider color="subtle"/>
  **3. How ambitious should the feature set be?**

  <radio-group direction="col" value={scope} onChange={setScope}>
    <radio value="basic">**A. Minimum viable** — all required functionality, clean interface.</radio>
    <radio value="enhanced">**B. Enhanced product (recommended)** — bulk validation, detailed decoder, CSV, filtering, duplicates and polished dashboard.</radio>
    <radio value="advanced">**C. Advanced** — enhanced product plus registry integration if feasible, extensive reporting and additional workflows.</radio>
  </radio-group>
  <button block onClick={()=>GenUI.issueNewTurn("My CIN checker decisions:\nVerification: "+verification+"\nDesign: "+design+"\nScope: "+scope+"\nLet's finalize the product specification and begin implementation planning.")}>Confirm product direction</button>
</box>

**My recommendation:** A + A + B.

One final point: the strongest submission won't necessarily have the most features. It will have a reliable validation engine, transparent limitations, excellent error handling and a polished interface.

Once we settle these decisions, we'll create the detailed product specification, file structure, validation rules and implementation plan before touching the code.

---

**User:**

add in all the features u suggested 
and also let me know where is it stored since u mentioned in weeb what does it do or how does it work

---

**Assistant:**

We'll include **all the features discussed**, not just the basic requirements. The goal is to build a complete, polished FileSure CIN & LLPIN Checker.

First, your question about storage is important. We need to get the architecture right because CAs and lawyers may paste confidential client information into this tool.

# 1. Final product scope

Our application will include all of these features:

| Feature | What it does |
|---|---|
| Bulk input | Paste multiple CINs and LLPINs |
| Auto-detection | Identify CIN vs LLPIN automatically |
| Smart cleanup | Remove accidental spaces and normalize input |
| Duplicate detection | Identify repeated identifiers |
| CIN validation | Validate all CIN components |
| LLPIN validation | Independently validate LLPIN structure |
| CIN decoder | Explain every part of a CIN |
| Error intelligence | Explain exactly why an identifier failed |
| Registry verification | Separate structural validity from actual MCA verification |
| Results dashboard | Show totals, valid and invalid counts |
| Search and filters | Find specific results |
| Detail panel | Inspect individual identifiers |
| CSV export | Download all validation results |
| Copy results | Copy individual decoded results |
| Dark mode | Switch between light and dark themes |
| Sample data | Try the tool without entering real data |
| Keyboard shortcuts | Make repeated use faster |
| Responsive UI | Work on desktop, tablet and mobile |

We will also include:
- Loading and processing states.
- Empty-input state.
- Invalid-input state.
- Very large input handling.
- Clear-all functionality.
- Progress indication for large batches.
- Accessible colours and keyboard navigation.

# 2. Where will the data be stored?

My recommendation is **browser-only processing, with no database and no backend for the MVP.**

Let's understand what that means.

There are three separate things:

<box border radius="lg" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="github" size="2xl"/>
    **1. GitHub — stores our source code**
  </row>
  <AsyncImage query="GitHub repository code files interface screenshot" aspectRatio="16:5" width="100%"/>
  - React components.
  - CIN and LLPIN validation logic.
  - CSS and design.
  - Tests and documentation.

  GitHub is where we maintain and publish our project code. It does not automatically store the identifiers entered by users.
  <text color="secondary" size="xs">Repository: public, as required by your assignment.</text>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="cloud" size="2xl"/>
    **2. Vercel — hosts our website**
  </row>
  <AsyncImage query="Vercel dashboard deployments project overview screenshot" aspectRatio="16:5" width="100%"/>
  - Hosts the built website.
  - Makes it publicly accessible through a URL.
  - Delivers website files through its global CDN.
  - Automatically redeploys when connected GitHub code is updated.

  Vercel serves the application to visitors. It does not need to store their CIN/LLPIN input.
  <text color="secondary" size="xs">Hosting: free Hobby plan, subject to its usage limits.</text>
  <Link ref="turn103172search2" title="Vercel deployment documentation"/>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="monitor" size="2xl"/>
    **3. User's browser — processes identifiers**
  </row>
  <AsyncImage query="Google Chrome browser developer tools application local storage panel" aspectRatio="16:5" width="100%"/>
  - User pastes identifiers.
  - JavaScript processes them locally.
  - Validation results are generated in browser memory.
  - User downloads the CSV directly.

  The identifiers do not need to travel to our server.
</box>

## 3. How the complete process works

Imagine a CA opens our website and pastes 500 CINs and LLPINs.

<box border radius="lg" padding={3} gap={2}>
  <box background="surface-secondary" padding={3} radius="md" align="center">
    <icon name="user" size="xl"/>
    **CA opens FileSure**
    <caption>Website downloaded from Vercel</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box border padding={3} radius="md" align="center">
    **Pastes 500 identifiers**
    <caption>Input stays in browser memory</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(13,148,136,0.10)" padding={3} radius="md" align="center">
    <icon name="cpu" size="xl"/>
    **Local validation engine**
    <caption>Processes all 500 identifiers using JavaScript</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box border padding={3} radius="md" align="center">
    **Results dashboard**
    <caption>Valid · Invalid · Duplicate · Decoded information</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" padding={3} radius="md" align="center">
    <icon name="file-spreadsheet" size="xl"/>
    **Download CSV**
    <caption>Generated directly in the browser</caption>
  </box>
</box>

**What happens when the user closes the browser?**

The data in browser memory disappears. We will not persist it automatically.

We could use browser `localStorage` to remember previous inputs, but I recommend against that for this product because client identifiers may be confidential.

We should also avoid sending identifier values to analytics, error-monitoring services or application logs.

One qualification: browser-only processing means our application code does not transmit the identifiers to our own backend. It does not mean the entire browsing session is invisible to the hosting provider or browser. Vercel still handles normal website requests and platform telemetry.

## 4. What about actual MCA verification?

This is where we need to be careful.

The MCA maintains company and LLP master data. Its official portal provides services to look up company and LLP master details. <Cite refs={["turn103172search36"]}/>

<Link url="https://www.mca.gov.in/" title="Ministry of Corporate Affairs official portal"/>

There are two different capabilities:

| Capability | Our MVP | Actual MCA lookup |
|---|---|---|
| Check identifier structure | Yes | Yes |
| Decode CIN components | Yes | Not necessary |
| Identify malformed entries | Yes | Yes |
| Confirm actual registration exists | No | Yes, if supported |
| Retrieve registered company name | No | Yes |
| Retrieve current company status | No | Yes |

We should not invent MCA records or claim that a CIN exists just because its format is correct.

For registry verification, we will investigate legitimate access methods separately. We should not build an unofficial scraper and assume it is reliable or permitted.

---

# 5. Final technical decision

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **FileSure architecture**
    <badge color="success">Proposed final</badge>
  </row>
  | Component | Decision |
  |---|---|
  | Frontend | React + TypeScript |
  | Build | Vite |
  | Styling | Tailwind CSS |
  | Validation | Browser-side TypeScript |
  | Database | None |
  | Backend | None for MVP |
  | Temporary storage | Browser memory |
  | Persistent storage | Disabled |
  | Hosting | Vercel |
  | Source code | Public GitHub |
  | Testing | Vitest |
  <divider color="subtle"/>
  **Data privacy principle**

  <row align="center" gap={2}>
    <icon name="shield-check" color="success" size="xl"/>
    **Identifiers stay on the user's device.**
  </row>
  No account, no login, no database, no server-side identifier processing.
</box>

## 6. One more important decision

I recommend that we explicitly display this message near the input area:

> Privacy-first validation. Your identifiers are processed locally in your browser and are not uploaded to FileSure servers.

This is a meaningful product advantage for professional users.

**Next, I suggest we finalize the validation engine specification.** We need to establish every CIN category code, state code, LLPIN rule, edge case and error message before implementing the parser. That is the part that determines whether the product is genuinely useful or just visually attractive.

---

**User:**

give me the complete finalized prject in a pdf , mentioning all that we just disccused for the final idea

---

**Assistant:**

<row align="center" gap={3}>
  <box background="surface" radius="lg" size="56px" align="center" justify="center">
    <icon name="file-pdf" color="danger" size="3xl"/>
  </box>
  <box flex="1" gap={1}>
    **FileSure — Final Project Specification**
    <text color="secondary" size="xs">PDF · Complete product plan</text>
    <badge color="success">Generated</badge>
  </box>
</row>

[**Download the finalized project PDF**](sandbox:/mnt/data/FileSure_CIN_LLPIN_Checker_Final_Project_Specification.pdf)

The PDF covers:

- Complete feature list and product scope.
- CIN and LLPIN validation and decoding.
- Error handling and registry verification.
- UI/UX and responsive design.
- React, TypeScript and Vite architecture.
- GitHub and Vercel deployment.
- Browser-side data processing and privacy.
- Testing, edge cases and acceptance criteria.
- Development roadmap and risks.
- Finalized product decisions.

**Important:** This is the finalized development specification, not a claim that the application is already built. Official CIN mappings and LLPIN rules still need verification before implementation.

---

*This file was created with GPTAha Free. [Upgrade to remove this notice →](https://www.gptaha.com/pricing?utm_source=export_watermark)*
