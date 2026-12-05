<div align="center">

# 🌱 Fosholink

### Know what touched your harvest.

**A spray record that checks itself, in Bangla, against Bangladesh’s own pesticide list, so exporters know which lots to hold, which to test, and which are clear, before the border tells them.**

[**▶ Live mockup**](https://fosholink-frontend.vercel.app) · [Repository](https://github.com/coconacodes/fosholink) · Aethermind 2026 · Agritech · Team **It Is What It Is**

![Round](https://img.shields.io/badge/Round%201-static%20frontend%20mockup-2D5A4F)
![SDG](https://img.shields.io/badge/UN%20SDG-2.4.1-DDA63A)
![Language](https://img.shields.io/badge/UI-Bangla%20%2B%20English-8DC07A)
![License](https://img.shields.io/badge/license-MIT-1E2925)

</div>

> **Static mockup only. No backend, database, or AI code until Dec 11, 12:00 PM, per rulebook §5.3.**
> This repository contains the Round 1 interface mockup and documentation. Everything described under “How it will work” is the design for the build window (Dec 11–20), not code that exists today.

---

## 📌 In 30 seconds

| | |
|---|---|
| **The problem** | Since February 2026, the EU physically checks **30%** of Bangladesh’s seem-bean shipments for pesticide residues. A residue test costs **৳3,000–15,000**, so exporters can’t test every lot, and most lots arrive with **no spray record** at all. |
| **The idea** | A field agent logs every spray from the packet, by voice or by typing, in Bangla. Fosholink checks the product against the Department of Agricultural Extension (DAE) registered list and the crop’s waiting period, then gives every lot a verdict: **Hold**, **Test** or **Clear**. |
| **Who pays** | The exporter, about **৳150–300 per farmer per season**, which is less than a single residue test. |
| **Why it matters** | Lab money goes to the riskiest lots first, risky lots are stopped before they ship, and farms build the records that strict markets ask for. |
| **UN goal** | SDG target **2.4**, indicator **2.4.1** (sustainable agriculture, including pesticide management). |

---

## 🧭 Table of contents

1. [The problem](#-the-problem)
2. [Why it hasn’t been solved](#-why-it-hasnt-been-solved)
3. [Our solution](#-our-solution)
4. [The three verdicts](#-the-three-verdicts)
5. [How it will work](#️-how-it-will-work)
6. [What is in this mockup](#-what-is-in-this-mockup)
7. [Try it in 60 seconds](#-try-it-in-60-seconds)
8. [Who uses it](#-who-uses-it)
9. [Business model](#-business-model)
10. [Market and rollout](#-market-and-rollout)
11. [Existing tools and the gap](#-existing-tools-and-the-gap)
12. [Impact and SDG 2.4](#-impact-and-sdg-24)
13. [Risks and how we handle them](#️-risks-and-how-we-handle-them)
14. [Design](#-design)
15. [Run, deploy and project structure](#️-run-deploy-and-project-structure)
16. [Rulebook compliance and AI tools used](#-rulebook-compliance-and-ai-tools-used)
17. [Sources](#-sources)
18. [Team and licence](#-team-and-licence)

---

## 🚨 The problem

Bangladesh earned **US$81.12 million** from vegetable exports in FY2024–25. A growing share of that trade now meets strict residue checks at the border.

| Fact | Number | Why it hurts |
|---|---|---|
| EU physical checks on Bangladeshi seem bean (since Feb 2026) | **30% of shipments** | Three in ten consignments are opened and tested at the border. One failed result means a rejected shipment and a lost order. |
| Cost of one pesticide-residue test in Bangladesh | **৳3,000–15,000** | An exporter buying from dozens of farms cannot afford to test every lot. |
| Surveyed farmers who skip pesticide waiting periods | **95%** | Crops are often picked before the chemical has broken down. |
| Farmers who keep any spray record | **3–7%** | The exporter has nothing to check before buying. |

**The core gap:** the exporter buys a lot without knowing *what* was sprayed, *whether it was allowed on that crop*, or *whether its waiting period had passed*. Lab testing is the only check, and it is too expensive to use on everything. So risky lots slip through, and clean lots get tested for nothing.

---

## 🔍 Why it hasn’t been solved

- **Records don’t exist.** Spray decisions happen in the field and are rarely written down.
- **Product names are messy.** Farmers and agents say brand names in Bangla, from memory, with local spellings. A list in English with registration numbers doesn’t match what people actually say.
- **Existing tools work at the wrong moment, or with the wrong list.** Some help choose a product *before* spraying; foreign spray-log apps use *foreign* product lists. Nothing checks the spray *after it happens*, against **DAE’s list**, **in Bangla**.
- **Exporters need a decision, not a logbook.** A list of sprays is not enough; they need to know which lots to hold, test or buy.

---

## 💡 Our solution

Fosholink turns each field visit into a **checked spray record** and each harvest lot into a **clear verdict**.

```mermaid
flowchart LR
    A["👩‍🌾 Pick the plot<br/>farmer · plot · crop"] --> B["🗣️ Log the spray<br/>say it or type it<br/>from the packet"]
    B --> C["📋 Check DAE’s list<br/>registration · crop ·<br/>waiting period"]
    C --> D["⚖️ Get the verdict<br/>Hold · Test · Clear<br/>with reasons"]
    D --> E["📦 Share the record<br/>exporter sees every lot<br/>buyer can open it"]
```

**Two questions, asked of every lot:**

1. **Was the spray allowed on this crop?** It is checked against DAE’s registered list for that crop.
2. **Has its waiting period passed?** The spray date plus the product’s waiting period is compared with the harvest date.

**Design principles:**

- **Bangla first** for the field agent; English first for the exporter.
- **Typing is the default, voice is optional.** Both lead to the same confirmation screen.
- **Nothing is saved without a human confirming it.** The agent sees the product, registration number, DAE line, waiting period and its source before saving.
- **“Nothing sprayed” is an explicit entry,** not a blank, so an empty record never looks clean by accident.
- **Works offline.** Field visits happen without signal; records sync later.
- **The app never recommends a pesticide.** It only checks what was actually used.

---

## ⚖️ The three verdicts

| Verdict | When | What the exporter should do |
|---|---|---|
| 🔴 **Hold** · আটকে রাখুন | A product with a cancelled registration was sprayed, **or** the lot was picked before its waiting period ended. | **Don’t buy or ship this lot.** |
| 🟠 **Test** · আগে ল্যাব টেস্ট | A product isn’t registered for this crop, the product or its waiting period is unknown, **or** the record has a gap (no visit logged for too long). | **Send it to the lab before shipping.** |
| 🟢 **Clear** · রেকর্ডে সমস্যা নেই | None of the above. | **Lowest testing priority.** “Clear” means *no problem in the record*. **It is not a lab result** and never claims a lot is residue-free. |

**The refusal rule:** a made-up or unregistered product name **can never produce a Clear lot**. If a name doesn’t match DAE’s list, the lot is marked **Test** and the agent is asked for a photo of the packet.

---

## ⚙️ How it will work

*(Design for the Dec 11–20 build window. None of this is implemented in Round 1.)*

```mermaid
flowchart LR
    H["🎙️ Hear<br/>speech → Bangla text"]:::ai --> X["🔎 Extract<br/>product · crop · date"]:::ai
    X --> M["📚 Match<br/>name vs DAE’s list<br/>spelling · sound · crop"]:::match
    M --> D["🔒 Decide<br/>fixed rules →<br/>Hold · Test · Clear"]:::rules
    D --> R["🗂️ Record<br/>lot record with<br/>every reason + source"]:::rec
    T["⌨️ Typed entry"] --> M
    classDef ai fill:#E3F2F6,stroke:#62B8CC,color:#0C1A15
    classDef match fill:#EAF4E4,stroke:#8DC07A,color:#0C1A15
    classDef rules fill:#FBEFD6,stroke:#E8A93A,color:#0C1A15
    classDef rec fill:#F4ECDD,stroke:#8DC07A,color:#0C1A15
```

| Layer | What it does | Who decides |
|---|---|---|
| **Hear** | Turns the agent’s spoken sentence into Bangla text. Typing skips this step. | AI (speech-to-text) |
| **Extract** | Pulls out only the product name, crop and spray date from the words that were said. Example: *“আজ সকালে পটলে ‹ব্র্যান্ড› স্প্রে করেছি”* → product ‹brand›, crop pointed gourd, date today. Relative dates like “পরশু” with a past-tense verb resolve to an exact date. | AI (language model), fields only |
| **Match** | Checks the name against every entry on DAE’s registered list by spelling, by sound, and by crop. A close match with one clear answer is accepted; two close matches with different verdicts make the agent pick; no match is refused. | Our matcher, plus a Bangla product-name list collected by hand |
| **Decide** | Applies fixed rules: registration status, crop registration, waiting period versus harvest date, and record gaps. | **Fixed rules only. The AI never decides a verdict.** |
| **Record** | Stores one record per lot with every reason and its source, readable by the exporter and shareable with a buyer. | — |

**Matching outcomes, explained in plain terms:**

| What the agent entered | What happens |
|---|---|
| Exact match on DAE’s list | Rules run |
| Close names, same verdict | Rules run |
| Close names, different verdicts | The agent picks one |
| Only the ingredient named | The app asks for the brand |
| Not a product name | **Test**; the app asks for the packet |
| Not on DAE’s list | **Test**, then review |

---

## 🖥️ What is in this mockup

Six screens built as a static, clickable prototype at 360 px phone width, using **invented demo data**. There is no server, no database, no microphone, and no AI.

| # | Screen | For | What it shows |
|---|---|---|---|
| 1 | **Plot list** | Field agent (Bangla) | Today’s plots with a verdict chip on every plot, a Hold · Test · Clear tally, the “harvestable for export from” date, and the next visit lifted to the top. |
| 2 | **Visit log** | Field agent | A big record button (the recording is **simulated**), a text field “প্যাকেটের নাম লিখুন বা বলুন”, and a “কিছু দেননি” (nothing sprayed) switch. An always-visible offline marker. |
| 3 | **Confirmation** | Field agent | The sentence as heard (editable), product, registration number, company, DAE line, waiting period with its source, and how the date was worked out. Also the “তালিকায় নেই — পরীক্ষা করুন” (not on the list — test) state. |
| 4 | **Lot verdict** | Exporter (English) | One verdict chip, every reason, and the source of each. |
| 5 | **Exporter lot list** | Exporter | Lots grouped by Hold · Test · Clear, with a three-part filter. |
| 6 | **The refusal** | Both | A made-up brand returns 0 matches, and **“এই লট কখনো Clear হবে না”** (this lot can never be Clear). |

---

## ▶ Try it in 60 seconds

Open the **[live mockup](https://fosholink-frontend.vercel.app)**. The numbered links above the phone frame jump to any screen.

1. **Plot list:** tap the highlighted plot.
2. **Visit log:** tap the microphone. After two seconds a sample sentence fills in and the product is found on the demo list. Tap **Next**.
3. **Confirmation:** read the product, registration number, waiting period and resolved date. Tap **সংরক্ষণ করুন** (Save).
4. **Exporter:** open screen 5, tap **Hold**, then open any lot to see its reasons.
5. **Refusal:** open screen 6. A made-up brand is refused.

**Tip:** on the visit log, type a made-up name. The app says it isn’t on the list and the lot will be marked Test.

---

## 👥 Who uses it

| User | Their job | What Fosholink gives them |
|---|---|---|
| **Field agent** (employed by the exporter or aggregator) | Visits 4–6 plots a day, records what was sprayed | A Bangla screen designed for 3–4 taps per log, built to work offline, and never asks them to guess a registration number |
| **Exporter / aggregator** | Decides which lots to buy, test or ship | A verdict for every lot, with reasons, so lab money goes to the riskiest lots |
| **Farmer** | Grows and sprays | A record of good practice that helps them sell to strict-market buyers |
| **Buyer abroad** | Needs confidence in the supply chain | A lot record they can open, with every spray and its source |

---

## 💰 Business model

| | |
|---|---|
| **Customer** | Exporters and aggregators selling to the EU and UK, starting with the SAFE BD gourd group |
| **Price (estimate)** | **৳150–300 per farmer per season**, which is about **৳9,400–18,750 per exporter per season** at 62.5 farmers per exporter. Per-shipment or per-lot pricing is the alternative. |
| **Why they’d pay** | One residue test costs ৳3,000–15,000. Fosholink costs less per farmer per season than one test, and tells the exporter *which* lots to test. |
| **Channels** | BFVAPEA, SAFE BD, Hortex Foundation, the Central Packing House, and direct visits to exporters |
| **Hard to copy** | A Bangla list of pesticide product names as farmers actually say them, collected by hand; field records that grow with every pilot |
| **Main costs** | Speech and model calls for voice entries, hosting, keeping DAE’s list current, and training field agents |

---

## 📈 Market and rollout

```mermaid
flowchart LR
    P["🟡 Pilot<br/>One aggregator in Jashore<br/>2–4 weeks · gourd or seem bean"] --> S["🟢 Seem-bean exporters<br/>facing the EU’s 30% checks"]
    S --> L["🟢 Strict-market vegetable exporters<br/>via BFVAPEA and the<br/>Central Packing House"]
```

| Stage | Who | Size |
|---|---|---|
| **First** | The SAFE BD gourd group | 2,500 farmers, 40 exporters |
| **Next** | Seem-bean exporters facing the EU’s 30% physical checks | Every exporter shipping seem bean to the EU |
| **Later** | Every vegetable exporter selling to strict markets | Reached through BFVAPEA and the Central Packing House |

**What we’re asking for:** one aggregator for a 2–4 week pilot on gourd or seem bean.

---

## 🗺️ Existing tools and the gap

| Tool | When it works | Product list | Bangla? |
|---|---|---|---|
| EWS-KT selection tool | **Before** spraying (helps choose a product) | Bangladesh | English and Bangla |
| US spray-log apps (VitiScribe, Croptracker) | **After** spraying | US product lists | No |
| Hindi and Marathi voice tools (Wadhwani AI) | Advisory | No DAE list | No |
| **Fosholink** | **After** spraying, per lot | **DAE’s registered list** | **Yes, Bangla first** |

We found no existing tool that checks Bangla product names against DAE’s list after spraying and turns the result into a per-lot verdict for the exporter.

---

## 🌍 Impact and SDG 2.4

**SDG target 2.4:** sustainable food production systems. **Indicator 2.4.1** includes pesticide management on agricultural land.

A pilot measures four things on its farms, at the start and at the end:

| Measure | What it shows |
|---|---|
| Logged sprays registered for the crop | Are farmers using products that are allowed? |
| Lots harvested after the waiting period | Are crops picked when residues have had time to break down? |
| Plots with a complete visit record | Is spraying now recorded at all? |
| Cancelled or unregistered products in logs | Are banned or unknown products leaving the system? |

We don’t claim to move the national indicator. We claim a measurable change on the farms in the pilot.

**Who benefits:**

- **Exporters:** the aim is fewer rejected shipments, and lab money spent where it matters.
- **Farmers:** access to buyers who need records.
- **Consumers at home and abroad:** fewer residues on food.
- **Bangladesh:** a stronger reputation in strict markets.

---

## 🛡️ Risks and how we handle them

| Risk | Our answer |
|---|---|
| Someone logs a fake or wrong product name | Unknown names are refused, the lot becomes **Test**, and a packet photo is requested. A made-up name can never make a lot Clear. |
| Speech recognition mishears Bangla | Typing is the default. Every entry goes through a confirmation screen before saving, and the AI only extracts fields; it never gives the verdict. |
| “Clear” is mistaken for “safe” | The word “safe” appears nowhere in the app. Clear always says **“not a lab result”** and means *lowest testing priority*. |
| Nothing was sprayed, but the record is just empty | “Nothing sprayed” is an explicit entry. Long gaps between visits make the lot **Test**. |
| No signal in the field | Offline-first design; records sync later. |
| DAE’s list changes | The list is versioned, and each verdict records which version and line it used. |

---

## 🎨 Design

**References (searched on Mobbin through the Mobbin MCP, iOS screens):**

1. **Voice entry with a transcript preview:** Apple Notes, ABY Journal, 5 Minute Journal.
2. **Status lists:** talabat, Shopify, DoorDash.
3. **Low-connectivity indicator:** AllTrails, Particle News, Alta.

Mobbin had no Bangla or Bangladeshi interface. The closest pattern, Arc Search’s language list (native script above, English below), shaped our bilingual pairing.

**Design system** (all values live in `frontend/src/styles/tokens.css`; every screen reads only from it):

- **Palette:** warm paper `#F6F1E7`, card `#FFFCF6`, ink `#1D2620`, one accent (river teal `#1F5B63`) used once per screen for the primary action, and three verdict tones: Hold clay `#A8432C`, Test turmeric `#A56A0B`, Clear leaf `#3B7646`. The accent can never be mistaken for a verdict.
- **Type:** Hind Siliguri for all UI text and Tiro Bangla for display moments, both with full Bangla conjunct support. Three sizes only: 22, 16 and 13 px.
- **Bangla and English in one relationship:** every bilingual label is a fixed pair, with the primary language on top and the other language as a 13 px caption directly under it. Agent screens are Bangla first; exporter screens are English first.
- **Grid:** 4 px spacing grid, 360 px base, 16 px side margins, 44 px minimum tap targets.
- **Craft moments:**
  - The next visit is a lifted card with an ink rule.
  - The microphone has breathing rings and a live waveform.
  - Product matches arrive after a short progress bar.
  - Save has a pressed state, a progress line and a drawn check mark.
  - Lot reasons read as a timeline.
  - The exporter sees one bar for the whole week.
- **States:** empty (before anything is typed), checking (a progress bar that always finishes), found, not on the list, wrong crop, zero entry, saving, saved. No spinner loops forever.
- **Never used:** gradients, glassmorphism, 3D icons, emoji in the interface, stock photos, a default framework palette, or the word “safe”.

---

## 🛠️ Run, deploy and project structure

**Run locally:** open `frontend/index.html` in a browser. Or serve it:

```bash
cd frontend
python3 -m http.server 8000
# open http://localhost:8000
```

**Deploy (Vercel):** import the repository, set the root directory to `frontend`, choose the “Other” preset, and leave the build command empty.

**Structure:**

```
fosholink/
├── README.md            ← you are here
├── LICENSE
└── frontend/
    ├── index.html       loads fonts, styles and scripts
    ├── README.md        technical notes for the mockup
    ├── LICENSE
    └── src/
        ├── data/seed.js     all invented demo data
        ├── components/      helpers, icons, top bar, verdict chip, screen picker
        ├── screens/         one file per screen (1–6)
        ├── styles/          tokens.css, base.css, components.css, screens.css
        └── main.js          hash router
```

It uses plain HTML, CSS and JavaScript, with no framework, no build step, no dependencies, no network calls and no storage. Refreshing the page resets the mockup.

---

## ✅ Rulebook compliance and AI tools used

- ✅ The repository was created after **25 Nov 2026**.
- ✅ It contains **a static frontend mockup only** (Round 1 exemption, 25 Nov – 5 Dec 2026).
- ✅ There is **no backend logic, database schema, API integration or AI/ML code** before **11 Dec 2026, 12:00 PM**.
- ✅ All data is **invented demo data**. Brand names such as “Democyp 10 EC” and “Fosholraja Gold” are fictional, and registration numbers are labelled DEMO.

**AI tools used to build this mockup:**

| Tool | Used for |
|---|---|
| **Claude** (Anthropic, claude.ai) | Writing the mockup code, seeded data, documentation, pitch deck and video |
| **Mobbin MCP** (through Claude) | Finding design references; it returns existing app screenshots and generates nothing |
| **Codex** (OpenAI) | Setting up a deployment |

No AI model runs inside the mockup.

---

## 📚 Sources

| Claim | Source |
|---|---|
| US$81.12M vegetable exports, FY2024–25 | Export Promotion Bureau (EPB) export data, FY2024–25 |
| EU physical checks on 30% of seem-bean shipments since Feb 2026 | EU Regulation 2026/194 |
| ৳3,000–15,000 per pesticide-residue test | Bangladeshi laboratory fee lists |
| 95% of surveyed farmers skip waiting periods; 3–7% keep spray records | Published farmer surveys on pesticide use in Bangladesh <!-- add survey names here --> |
| SAFE BD: 2,500 farmers, 40 exporters | Swisscontact SAFE BD project page |
| EWS-KT selection tool | The Financial Express |
| VitiScribe, Croptracker | Product pages |
| Hindi and Marathi voice tools | Wadhwani AI |
| SDG indicator 2.4.1 | UN SDG indicator metadata (FAO) |

---

## 🤝 Team and licence

**Team It Is What It Is** · Aethermind 2026 · Agritech

Released under the **MIT License**. See [`LICENSE`](LICENSE).

<div align="center">

**Fosholink: the farm-level record behind every export lot.**

</div>
