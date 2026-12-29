# IBEW & JATC Apprenticeship Aptitude Dataset & Reference Toolkit (`v30`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25603266.svg)](https://doi.org/10.5281/zenodo.25603266) [![Dataset on HF](https://huggingface.co/datasets/huggingface/badges/resolve/main/dataset-on-hf-sm.svg)](https://huggingface.co/datasets/willzero200/ibew-jatc-aptitude-dataset) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Open MIT-licensed primary-source dataset and zero-dependency ES module toolkit cataloging **US electrical apprenticeship aptitude exam providers, published test subjects, 2027 recruitment windows, Personal Experience Form (PEF) deadlines, and verification math** powering **[ElecPrep](https://elecprep.com/)** (**343 unique free worked practice items** including our **210-item 6-area GAN Practice Bank** across 3×70 sets with 30 blind-verified Problem Solving items & **82 original CAD SVGs**, zero duplicate stems).

- **Permanent Zenodo Archive (Concept DOI — always latest):** [https://doi.org/10.5281/zenodo.25603266](https://doi.org/10.5281/zenodo.25603266)
- **Hugging Face Dataset Mirror:** [https://huggingface.co/datasets/willzero200/ibew-jatc-aptitude-dataset](https://huggingface.co/datasets/willzero200/ibew-jatc-aptitude-dataset)
- **Interactive Practice Simulator (Free, Zero Signup):** [https://elecprep.com/ibew-aptitude-test](https://elecprep.com/ibew-aptitude-test)
- **2027 IBEW Apprenticeship Openings Calendar (All 22 Verified Locals):** [https://elecprep.com/2027-ibew-apprenticeship-openings](https://elecprep.com/2027-ibew-apprenticeship-openings)
- **Interactive Dual-Section Score & Local Cutoff Calculator:** [https://elecprep.com/ibew-aptitude-score-calculator](https://elecprep.com/ibew-aptitude-score-calculator)
- **50-State IBEW & JATC Directory:** [https://elecprep.com/state-jatc-requirements](https://elecprep.com/state-jatc-requirements)
- **GAN Aptitude Practice Bank (210 Free Qs · 6 Areas · 3×70 Sets · 72 SVGs) & 12-Local PEF Guide:** [https://elecprep.com/gan-aptitude-test](https://elecprep.com/gan-aptitude-test)
- **NJATC / ETA / AIR Exam Blueprint:** [https://elecprep.com/njatc-aptitude-test](https://elecprep.com/njatc-aptitude-test)
- **Editorial Methodology & Public Correction Log:** [https://elecprep.com/about#correction-log](https://elecprep.com/about#correction-log)

> **Independent Disclaimer:** Maintained by **kverona LLC** (United States). This open dataset and ElecPrep are independent educational resources and are **not** affiliated with, endorsed by, or sponsored by the IBEW, NECA, local JATC committees, GAN Human Resources, or the Electrical Training Alliance (ETA). Primary-source checks span **December 16–29, 2026** (including Dec 29 updates for DC Local 26 2027 4,500-cap closure → Spring 2028, LA Local 11 Jan 11–15, 2027 Q1 2,000-cap window, and Seattle Local 46 provisional-rules flag pending early-Jan 2027 portal posting)—always confirm active rules directly with your local JATC before applying.

---

## What's New in `v30.0.0` (December 29, 2026)

- **Expanded from 18 → 22 distinct verified IBEW locals (`23` official notices):** Added primary-source records for **Atlanta Local 613** (Tier 1 confirmed NJATC/AIR with published `5/9` cutoff, May 1–31, 2027 window, and Jan 1, 2027 `$65` fee schedule), **San Francisco Local 6** (Tier 2 published algebraic functions & 10th-grade reading, 9 Bay Area counties), **Seattle Local 46** (reopening Monday, Jan 25, 2027 @ 9:00 AM via new portal — prior `$75` / 60-day / transcript rules flagged provisional pending early-Jan 2027 update), and **Philadelphia Local 98 Zone 2** (Collegeville Jan 4–Apr 16, 2027 in-person window, `$100` money order).
- **Dec 29, 2026 Live Cycle Updates:**
  - **Washington, DC Local 26:** 2027 apprentice applications **CLOSED** Dec 1, 2026 after reaching the 4,500-application cap; 2028 applications open Spring 2028 (existing 2027 cohort continues through the 5-section GAN + permanent 2-week PEF pipeline).
  - **Los Angeles Local 11 (ETI):** Published Q1 2027 TradeSchool window **January 11–15, 2027 @ 7:00 AM PST** with a strict **2,000-application cap** (Q2–Q4 Apr/Jul/Oct dates pending on `laett.com`).
- **6-Area GAN Alignment:** ElecPrep's companion free GAN Practice Bank expanded from `180` (5 areas) to **`210` unique items across all 6 published GAN areas** (adding `30` blind-verified Problem Solving items aligned with Columbus Local 683's published 6-ability outline).

---

## Why 4-Tier Evidence Separation Matters

Across US electrical apprenticeship jurisdictions, many prep sites conflate **curriculum affiliation (ETA)**, **aptitude exam vendor (ETA/AIR vs. GAN)**, and **PEF administrator (GAN Human Resources vs. local PEF)**. To prevent vendor over-attribution, this dataset reports **22 distinct verified IBEW locals across 23 official recruitment jurisdictions/notices** under **4 explicit evidence tiers**:

| Evidence Tier | Distinct Locals | Official Notices | Included Locals (Verified Dec 16–29, 2026) |
| :--- | :---: | :---: | :--- |
| **Tier 1 — Confirmed Traditional ETA / AIR** | 6 | 7 | [Houston 716](https://elecprep.com/ibew-local-716-aptitude-test), [NY Local 3](https://elecprep.com/ibew-local-3-aptitude-test) (Greater NYC + Westchester-Fairfield), [Baltimore 24](https://elecprep.com/ibew-local-24-aptitude-test), [Cleveland 38](https://elecprep.com/ibew-local-38-aptitude-test), [Las Vegas 357](https://elecprep.com/ibew-local-357-aptitude-test), [Atlanta 613](https://elecprep.com/ibew-local-613-aptitude-test) (`5/9` cutoff) |
| **Tier 2 — Published Algebra & Reading (Vendor Unnamed)** | 2 | 2 | [San Jose 332 (ETASV)](https://elecprep.com/ibew-local-332-aptitude-test), [San Francisco 6 (SFJATC)](https://elecprep.com/ibew-local-6-aptitude-test) |
| **Tier 3 — Confirmed GAN Aptitude Battery + PEF** | 10 | 10 | [Los Angeles 11](https://elecprep.com/ibew-local-11-aptitude-test), [Dallas 20](https://elecprep.com/ibew-local-20-aptitude-test), [Washington DC 26](https://elecprep.com/ibew-local-26-aptitude-test), [Denver 68](https://elecprep.com/ibew-local-68-aptitude-test), [Boston 103](https://elecprep.com/ibew-local-103-aptitude-test), [Phoenix 640](https://elecprep.com/ibew-local-640-aptitude-test), [Portland 48](https://elecprep.com/ibew-local-48-aptitude-test), [Minneapolis 292](https://elecprep.com/ibew-local-292-aptitude-test), [Columbus 683](https://elecprep.com/ibew-local-683-aptitude-test) (6 areas), [Detroit 58](https://elecprep.com/ibew-local-58-aptitude-test) |
| **Tier 4 — Verified PEF / Portal Rules (Exam Vendor Unspecified or Pending 2027 Update)** | 4 | 4 | [Indianapolis 481 (GAN HR PEF)](https://elecprep.com/ibew-local-481-aptitude-test), [Chicago 134 (Local PEF)](https://elecprep.com/ibew-local-134-aptitude-test), [Seattle 46 (New Portal Jan 25, 2027)](https://elecprep.com/ibew-local-46-aptitude-test), [Philadelphia 98 Zone 2 (ATEI Collegeville)](https://elecprep.com/ibew-local-98-aptitude-test) |
| **Total Internally Verified Primary Sources** | **22** | **23** | Machine-readable JSON & CSV in [`data/`](./data) |

---

## Repository Structure

```text
.
├── data/
│   ├── verified-locals.json        # 22 verified IBEW locals / 23 notices (4-tier schema)
│   ├── verified-locals.csv         # RFC 4180 flat CSV export for spreadsheets / pandas
│   └── pef-deadlines.json          # 12 verified PEF programs · 96 tiered documentation items
├── src/
│   ├── pef-deadline.mjs            # DST-safe UTC calendar-date arithmetic & RFC 5545 .ics export
│   ├── paper-folding-verifier.mjs  # 2D Cartesian reflection & idealized gear-train verifiers
│   └── index.mjs                   # Barrel exports
├── tests/
│   └── verify.test.mjs             # Built-in node:test verification suite (zero dependencies)
├── CITATION.cff
├── .zenodo.json
└── LICENSE                         # MIT
```

---

## Quick Start (Zero Dependencies · Node.js 18+)

```bash
git clone https://github.com/kverona-ai/ibew-jatc-aptitude-dataset.git
cd ibew-jatc-aptitude-dataset
npm test
```

### 1. DST-Safe PEF Deadline Calculation & RFC 5545 `.ics` Export

```js
import fs from 'node:fs';
import { computePefDeadline, buildPefIcs } from './src/pef-deadline.mjs';

const pef = JSON.parse(fs.readFileSync('./data/pef-deadlines.json', 'utf8'));

// Crosses US Daylight Saving Time spring-forward (Mar 14, 2027) without 1-day drift:
const estimate = computePefDeadline(pef.locals.TX, '2027-03-01', '2027-03-05');
// => { triggerIso: '2027-03-01', targetIso: '2027-03-15', diffDays: 10, windowDays: 14, isEstimate: true }

const icsString = buildPefIcs(pef.locals.TX, '2027-03-01');
// Produces an all-day VALUE=DATE VEVENT separating [ESTIMATE] from GOVERNING OFFICIAL RULE
```

### 2. Deterministic 2D Cartesian Spatial Paper-Folding & Gear-Train Verification

```js
import { unfoldHoles, verifyGearTrain } from './src/paper-folding-verifier.mjs';

// Single vertical crease at x = 0.5, punched at (0.44, 0.14):
unfoldHoles([{ x: 0.44, y: 0.14 }], [{ type: 'vertical', c: 0.5 }]);
// => [ { x: 0.44, y: 0.14 }, { x: 0.56, y: 0.14 } ]

// 3-gear external mesh: Gear A (20T, 60 RPM CW) <-> Gear B (40T) <-> Gear C (10T):
verifyGearTrain([20, 40, 10], 60, 'CW');
// => { outputRpm: 120, outputDirection: 'CW', intermediate: [...] }
```

---

## Primary-Source Verification & Corrections

Spot a changed recruitment window, fee, or testing vendor? Open a Pull Request or email `support@elecprep.com` with the official JATC URL or policy PDF. See [CONTRIBUTING.md](./CONTRIBUTING.md) and the live public correction log at [elecprep.com/about#correction-log](https://elecprep.com/about#correction-log).

## License

MIT © 2026 [kverona LLC](https://elecprep.com/)
