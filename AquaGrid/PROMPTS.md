# PROMPTS.md — AI-Assisted Development Log for AquaGrid Jabalpur

This document records the actual AI-assisted development workflow, key prompts, iterations, debugging findings, and outcomes used to build **AquaGrid Jabalpur** inside Google Antigravity. No artificial or fabricated development history is included.

---

## 1. Master Project Specification & Initial Inspection Prompt

- **Goal:** Establish project rules (data honesty, zero fabricated coordinates/ward boundaries, English + Hindi parity, Ramnagara historical context, beginner-friendly explanations) and inspect the pre-existing workspace before editing.
- **Prompt Used:** Master Project Prompt (`AQUAGRID JABALPUR — MASTER PROJECT PROMPT`, Sections 1–10) instructing the assistant to first inspect all existing files, identify completed vs. broken/missing pieces, explain real vs. synthetic Jabalpur datasets, and wait for approval before coding.
- **Outcome:**
  - Discovered that an earlier prototype scaffold existed (`index.html`, `styles.css`, `data/jabalpur_data.js`, `js/models.js`, `js/charts.js`, `js/map.js`, `js/aquaassist.js`, `i18n/translations.js`, `js/app.js`, `README.md`).
  - Diagnosed a critical version mismatch: `index.html`, `styles.css`, `models.js`, `charts.js`, `map.js`, `aquaassist.js`, and `jabalpur_data.js` had been expanded to 9 sections + floating drawer, while `js/app.js` and `i18n/translations.js` were still from an earlier version — leaving Usage & Rainwater, Citizen Demo Reporting, About & Sources, Chart 5 (Rainfall), Prediction Locality Alerts, FairShare Locality/Tanker mode, and the floating AquaAssist drawer unwired.
  - Identified missing prompt requirements: Storage infrastructure layer/summary, user-editable demand & priority weights in FairShare, Residential vs. Commercial comparison in the Consumption Calculator, complete Hindi translations, and `PROMPTS.md`.

---

## 2. Translation & Bilingual Dictionary Alignment (`i18n/translations.js`)

- **Goal:** Ensure 100% of UI labels, charts, 3-part explanations, forms, placeholders, disclaimers, and dynamic templates work identically in English and natural Hindi.
- **Approach:** Extracted all 172 `data-i18n` and `data-i18n-placeholder` keys from `index.html` and authored a complete synchronized `en` and `hi` dictionary in `i18n/translations.js` (including the 5th system flow step, Chart 5 IMD rainfall, Storage Infrastructure summary, FairShare locality/tanker controls, Household vs. Commercial comparison, all 5 Citizen Help topics, Demo Reporting labels, and About & Sources).
- **Verification Outcome:** Automated PowerShell key-extraction check confirmed `0` missing leaf keys across all 172 HTML translation bindings.

---

## 3. Map Storage Layer, FairShare Custom Controls & Calculator Enhancements

- **Files Updated:** `index.html`, `styles.css`, `js/map.js`, `js/models.js`
- **Iterations & Decisions:**
  - **Storage Infrastructure & Map Layer:** Added a verified Storage Infrastructure summary card in Statistics and a dedicated `Storage Reservoirs (OHTs unpublished)` layer toggle in `js/map.js` highlighting Bargi, Pariyat, and Khandari reservoir storage rings while explicitly disclosing that municipal OHT GPS coordinates are not openly published.
  - **Editable FairShare Inputs:** Updated `computeFairShare` in `js/models.js` to sort by `priorityWeight` dynamically (so custom sector priorities work just like locality priorities) and added inline demand/priority input styling and reset controls in `index.html` / `styles.css`.
  - **Residential vs. Commercial Comparison:** Added `#hh-compare-box` in `index.html` and `styles.css` to compare user-entered household consumption against the 135 LPCD CPHEEO residential standard and illustrative small shop/clinic benchmarks.

---

## 4. Full Application Controller Wiring (`js/app.js`)

- **Goal:** Reconnect every interactive feature defined in `index.html`, `js/models.js`, and `js/charts.js` without breaking existing functionality.
- **Features Wired:**
  - All 5 Statistics charts + toggleable HTML data tables (`Show/Hide Table`) + contextual `Ask AquaAssist` buttons.
  - Interactive Predictions sliders + `computeLocalityAlerts` rendering into `#pred-alerts-grid`.
  - FairShare `sector` vs. `locality` scope switching, tanker capacity selector (`5 / 10 / 15 KL`), inline demand & priority editing, reset button, and conservation invariant badge (`allocated <= available`).
  - Live Household Water Consumption Calculator + Rainwater Harvesting Planner (`Area × Rainfall × Efficiency`).
  - Citizen Demo Reporting form with `localStorage` persistence (`aquagrid_jabalpur_demo_reports_v1`), privacy reminder, and Reset Demo Data button.
  - About & Sources transparency cards and full source registry table.
  - Floating AquaAssist drawer open/close, context pill updates, and map-to-chat integration (`window.AQUAGRID_OPEN_CONTEXT_CHAT`).

---

## 5. Browser Testing, Debugging & Fixes

- **Testing Setup:** Launched a local `.NET HttpListener` static server (`http://localhost:8765/index.html`) and ran a browser QA agent across all 9 pages, calculators, simulators, forms, map layers, AquaAssist queries, and the `English | हिन्दी` switcher.
- **Bugs Found & Fixed During Live Browser QA:**
  1. **AquaAssist Substring Collision (`js/aquaassist.js`):**
     - *Symptom:* Asking `"Where does Jabalpur get its water?"` returned the modelled risk card for `"Jabalpur Junction & Civic Hub"` instead of Jabalpur's water sources.
     - *Root Cause:* Loop `1` matched the first word of each zone name (`"Jabalpur"` from `"Jabalpur Junction & Civic Hub"`) before checking water-source keywords.
     - *Fix:* Replaced generic `firstWord` matching with an explicit `localityKeywords` map (e.g., matching `"jabalpur junction"`, `"junction"`, `"railway station"`, `"जंक्शन"` for the railway hub). Re-tested English, Hindi (`"जबलपुर को पानी कहाँ से मिलता है?"`), and Hinglish (`"paani kam aaye ya leak ho to kya kare?"`) queries — all returned accurate answers in the visitor's language.
  2. **Medium-Viewport Navigation Overflow (`styles.css`):**
     - *Symptom:* At `862×722` viewport width, `.nav-scroll` overflowed horizontally with a scrollbar.
     - *Fix:* Enabled `flex-wrap: wrap` on `.nav-scroll`; verified `0` offscreen nav tabs on reload.
- **Final Verification Result:** All 11 interactive QA checks passed in the browser with `0` console errors and `0` failed HTTP requests.
