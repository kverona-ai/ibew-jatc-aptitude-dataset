# IBEW & JATC Apprenticeship Aptitude Dataset & Reference Toolkit (`v25`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25603266.svg)](https://doi.org/10.5281/zenodo.25603266) [![Dataset on HF](https://huggingface.co/datasets/huggingface/badges/resolve/main/dataset-on-hf-sm.svg)](https://huggingface.co/datasets/willzero200/ibew-jatc-aptitude-dataset) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Open MIT-licensed primary-source dataset and zero-dependency ES module toolkit cataloging **US electrical apprenticeship aptitude exam providers, published test subjects, Personal Experience Form (PEF) deadlines, and verification math** powering **[ElecPrep](https://elecprep.com/)** (303+ unique free worked practice items including our 180-item 5-area GAN Practice Bank across 3×60 sets & 72+ original CAD SVGs).

- **Permanent Zenodo Archive (Concept DOI — always latest):** [https://doi.org/10.5281/zenodo.25603266](https://doi.org/10.5281/zenodo.25603266) (`v25.0.1` snapshot: [10.5281/zenodo.25603267](https://doi.org/10.5281/zenodo.25603267))
- **Hugging Face Dataset Mirror:** [https://huggingface.co/datasets/willzero200/ibew-jatc-aptitude-dataset](https://huggingface.co/datasets/willzero200/ibew-jatc-aptitude-dataset)

- **Interactive Practice Simulator (Free, Zero Signup):** [https://elecprep.com/](https://elecprep.com/)
- **Interactive Dual-Section Score & Local Cutoff Calculator (All 18 Verified Locals):** [https://elecprep.com/ibew-aptitude-score-calculator](https://elecprep.com/ibew-aptitude-score-calculator)
- **50-State IBEW & JATC Directory:** [https://elecprep.com/state-jatc-requirements](https://elecprep.com/state-jatc-requirements)
- **GAN Aptitude Practice Bank (180 Free Qs · 3×60 Sets · 72 SVGs) & 12-Local PEF Guide:** [https://elecprep.com/gan-aptitude-test](https://elecprep.com/gan-aptitude-test)
- **NJATC / ETA / AIR Exam Blueprint:** [https://elecprep.com/njatc-aptitude-test](https://elecprep.com/njatc-aptitude-test)
- **Editorial Methodology & Automated QA Ledger:** [https://elecprep.com/about#methodology](https://elecprep.com/about#methodology)

> **Independent Disclaimer:** Maintained by **kverona LLC** (United States). This open dataset and ElecPrep are independent educational resources and are **not** affiliated with, endorsed by, or sponsored by the IBEW, NECA, local JATC committees, GAN Human Resources, or the Electrical Training Alliance (ETA). Initial full 18-local sweep conducted **December 16, 2026**; San Jose Local 332 (ETASV 2027 7-date Application Calendar PDF), Phoenix Local 640 (MST timezone & non-refundable fee), and Indianapolis Local 481 (qualified-email vs. GAN HR PEF-link trigger reconciliation) re-verified **December 23, 2026**—always confirm active rules directly with your local JATC before applying.

---

## Why 4-Tier Evidence Separation Matters

Across US electrical apprenticeship jurisdictions, many prep sites conflate **curriculum affiliation (ETA)**, **aptitude exam vendor (ETA/AIR vs. GAN)**, and **PEF administrator (GAN Human Resources vs. local PEF)**. For example:

- **Indianapolis Local 481 (ETI)** confirms **GAN Human Resources PEF** administration effective October 1, 2026 (with a strict 14-day cutoff and top-scorer oral interview), but inspected ETI FAQ/process pages do **not** explicitly name the aptitude test vendor.
- **San Jose Local 332 (ETASV)** explicitly publishes **Algebraic Functions & Reading Comprehension** subjects without naming a commercial vendor beyond *"Electrical Training Aptitude Test"*.
- **Detroit Local 58 (EITC)** confirms a **GAN Testing Systems** partnership and GAN HR PEF without publishing an exact section list or duration on inspected pages.
- **Columbus Local 683 (ETC)** explicitly lists **6 named abilities** (including *problem-solving*), distinguishing it from standard 5-area GAN summaries.

To prevent vendor over-attribution, this dataset reports **18 distinct verified IBEW locals across 19 official recruitment jurisdictions/notices** under **4 explicit evidence tiers**:

| Evidence Tier | Distinct Locals | Official Notices | Included Locals (Verified Dec 16 & Re-Verified Dec 23, 2026) |
| :--- | :---: | :---: | :--- |
| **Tier 1 — Confirmed Traditional ETA / AIR** | 5 | 6 | [Houston 716](https://elecprep.com/ibew-local-716-aptitude-test), [NY Local 3](https://elecprep.com/ibew-local-3-aptitude-test) (Greater NYC + Westchester-Fairfield), [Baltimore 24](https://elecprep.com/ibew-local-24-aptitude-test), [Cleveland 38](https://elecprep.com/ibew-local-38-aptitude-test), [Las Vegas 357](https://elecprep.com/ibew-local-357-aptitude-test) |
| **Tier 2 — Published Algebra & Reading (Vendor Unnamed)** | 1 | 1 | [San Jose 332 (ETASV)](https://elecprep.com/ibew-local-332-aptitude-test) |
| **Tier 3 — Confirmed GAN Aptitude Battery + PEF** | 10 | 10 | [Los Angeles 11](https://elecprep.com/ibew-local-11-aptitude-test), [Dallas 20](https://elecprep.com/ibew-local-20-aptitude-test), [Washington DC 26](https://elecprep.com/ibew-local-26-aptitude-test), [Denver 68](https://elecprep.com/ibew-local-68-aptitude-test), [Boston 103](https://elecprep.com/ibew-local-103-aptitude-test), [Phoenix 640](https://elecprep.com/ibew-local-640-aptitude-test), [Portland 48](https://elecprep.com/ibew-local-48-aptitude-test), [Minneapolis 292](https://elecprep.com/ibew-local-292-aptitude-test), [Columbus 683](https://elecprep.com/ibew-local-683-aptitude-test), [Detroit 58](https://elecprep.com/ibew-local-58-aptitude-test) |
| **Tier 4 — Confirmed PEF / Unspecified Exam Vendor** | 2 | 2 | [Indianapolis 481 (GAN HR PEF)](https://elecprep.com/ibew-local-481-aptitude-test), [Chicago 134 (Local PEF)](https://elecprep.com/ibew-local-134-aptitude-test) |
| **Total Internally Verified Primary Sources** | **18** | **19** | Machine-readable JSON & CSV in [`data/`](./data) |

---

## Repository Structure

```text
.
├── data/
│   ├── verified-locals.json        # 18 verified IBEW locals / 19 notices (4-tier schema)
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

Spot a changed recruitment window, fee, or testing vendor? Open a Pull Request or email `support@elecprep.com` with the official JATC URL or policy PDF. See [CONTRIBUTING.md](./CONTRIBUTING.md) and the live revision ledger at [elecprep.com/about#methodology](https://elecprep.com/about#methodology).

## License

MIT © 2026 [kverona LLC](https://elecprep.com/)
