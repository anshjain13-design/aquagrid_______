# AquaGrid Jabalpur

**AquaGrid Jabalpur** is a bilingual (**English | हिन्दी**), zero-backend civic-tech prototype built to help citizens and planners in **Jabalpur, Madhya Pradesh** understand municipal water availability, demand, infrastructure, modelled risks, conservation potential, and fair scarcity allocation.

---

## 1. Problem Statement & Solution

### The Problem
Jabalpur's municipal water system combines perennial Narmada river supply (anchored by Bargi Dam) with rain-fed reservoirs (Pariyat and Khandari). In practice, citizens face recurring seasonal pressure drops in summer and temporary supply disruptions during rising-main pipeline or valve repairs — such as documented historical maintenance shutdowns at the **120 MLD Ramnagara Water Treatment Plant** *(historical civic news context; AquaGrid never implies a past disruption is happening live today)*. Meanwhile, public water statistics are scattered across technical reports, ward-level live data is unavailable, and citizens lack simple tools to estimate household savings or rainwater harvesting potential.

### The Solution
AquaGrid Jabalpur unifies verified public data, transparent simulation models, and practical citizen utilities in one accessible, login-free web platform:
- **Strict Data Honesty:** Every number carries a source, date, unit, coverage, and data-type badge (`Verified Current`, `Historical`, `Calculated`, `Estimated`, or `Simulated / Modelled`).
- **Plain-Language Insights:** Every chart explains **1. What it shows**, **2. What it means**, and **3. Why it matters**.
- **Bilingual Citizen Access:** Full **English | हिन्दी** toggle across navigation, maps, charts, calculators, forms, and **AquaAssist** (which also understands **Hinglish**).

---

## 2. Features & How They Work

1. **Home:** Introduces Jabalpur's 5-stage water flow (Sources → WTPs → OHT Storage → Distribution → Homes/Businesses), key verified/historical KPIs, the Ramnagara historical context, and the 5-tag data honesty legend.
2. **Water Statistics:** Interactive Chart.js visualizations (with offline text fallbacks and toggleable data tables) covering:
   - WTP installed capacity (178 MLD) vs. historical utilization (~130 MLD)
   - Sectoral demand (~190 MLD) vs. historical municipal supply baseline (~150 MLD)
   - Storage infrastructure & OHT data-gap summary
   - CGWB district groundwater balance (`Safe`, 51.3%–55.6% extraction)
   - Census 2011 baseline vs. projected urban water need (2011–2031)
   - IMD normal monthly rainfall (1,331.1 mm/year)
3. **Explore Jabalpur — Interactive City Map:** Built with Leaflet + OpenStreetMap featuring 7 toggleable layers (**Dams & Water Sources**, **Water Treatment Plants**, **Storage Reservoirs**, **Residential**, **Commercial**, **Industrial**, **Public-Service**) plus a **Modelled Risk Index** color overlay. Discloses openly that 79-ward shapefiles, underground pipes, and municipal OHT GPS coordinates are not publicly published.
4. **Modelled Water Risk Index:** Weighted transparent scoring formula (`35%` Source Vulnerability + `25%` Aquifer/Geology Proxy + `20%` Demand Density + `20%` Historical Reliability Gap) with data coverage % and uncertainty notes per locality.
5. **Supply & Demand Predictions:** Interactive sliders for seasonal/supply availability (`-35%` to `+20%`), population growth (`0%` to `+40%`), Non-Revenue Water / pipe leakage (`15%` to `50%`), and summer demand multiplier (`0.90×` to `1.25×`), plus a dynamic **Simulated Locality Shortage Pressure Watch**.
6. **FairShare Water & Tanker Allocation Simulator:** Compares **Equal Share**, **Demand-Proportional**, and **Priority-Based FairShare** across both **Citywide Sectors** and **Key Localities** (with 5/10/15 KL simulated tanker trip estimates). Users can edit demand (MLD) and priority weights directly in the table while a strict mathematical invariant guarantees `Total Allocated ≤ Available Supply`.
7. **Household Consumption & Rainwater Harvesting (RWH) Planner:**
   - **Household Calculator:** Estimates daily (L), monthly (KL), and per-person (LPCD) usage across 6 categories, compares against India's **135 LPCD CPHEEO norm** and illustrative commercial shop/clinic benchmarks, and estimates conservation savings.
   - **Rainwater Harvesting Planner:** Computes `Annual Collection (L) = Roof Area (m²) × Annual Rainfall (mm) × Collection Efficiency` using Jabalpur's 1,331.1 mm normal rainfall and monthly IMD distribution.
8. **Citizen Help & Demo Issue Reporting:** Practical guidance for all 5 citizen issue types (pipeline leakage, supply disruption, low pressure, water wastage, water quality) plus a browser-only (`localStorage`) demonstration logger and dashboard. Explicitly states it is **not** connected to JMC (`181` / ward offices should be used for real complaints).
9. **AquaAssist (Floating Assistant):** Accessible from any section via the floating chat drawer or context buttons on maps and charts. Runs locally on the site's verified dataset (no external paid API or exposed keys) and responds in **English**, **हिन्दी**, or **Hinglish**.
10. **About & Data Sources:** Full public source registry with dates, coverage, data types, and known data gaps.

---

## 3. Technologies Used

- **HTML5, CSS3, and Vanilla JavaScript** (modular classic `<script defer>` architecture; works on both `http://` and `file://`)
- **Chart.js 4.4.4** (CDN with automatic text fallback if offline)
- **Leaflet 1.9.4 + OpenStreetMap** (CDN with offline guidance fallback)
- **Google Fonts:** `Inter` and `Noto Sans Devanagari`
- **Browser `localStorage`:** Stores demonstration citizen reports locally without backend servers or personal data collection.

---

## 4. Data Sources & Dates

| Source | Date / Period | Coverage | Data Type | Key Figures Used |
| :--- | :--- | :--- | :--- | :--- |
| **Census of India** | 2011 | JMC Proper (79 wards, ~263.49 sq. km) | Historical | 1,055,525 JMC residents; 1,081,677 Urban Agglomeration |
| **UN-Habitat (Water for Asian Cities — Jabalpur WDM)** | 2006–2010 | Jabalpur Municipal Area & MP Cities | Historical | ~130 MLD surface + ~20 MLD groundwater, ~2–3 hrs/day supply, 33%–60% NRW |
| **Central Ground Water Board (CGWB)** | Dynamic Assessment | Jabalpur District (~5,211 sq. km) | Verified Current | Safe category (51.3%–55.6% extraction); 61,273–64,498 ha.m recharge |
| **JMC / AMRUT / MPUDC Reports** | 2015–2024 | Lalpur, Ranjhi, Bhongadwar WTPs & STPs | Verified Current | WTP capacity 178 MLD (97 + 54 + 27); STP capacity 66 MLD (34 + 32) |
| **Narmada Valley / Public Dam Records** | Static Design | Bargi Dam | Verified Current | 3,920 MCM gross / 3,180 MCM live storage |
| **India Meteorological Department (IMD)** | Long-Term Normal | Jabalpur Region | Verified Current | 1,331.1 mm normal annual rainfall (~91% Jun–Sep; Aug peak 432.1 mm) |
| **Local Civic Press (Naidunia / Bhaskar)** | Historical Reports | Ramnagara 120 MLD WTP | Historical | Past rising-main/valve repair disruptions used as problem context |

---

## 5. Real vs. Simulated Data

- **Verified / Historical Public Data:** Census 2011 counts, WTP/STP installed capacities, Bargi Dam storage, CGWB district groundwater balance, IMD rainfall normals, and verified landmark/plant coordinates.
- **Calculated / Estimated Data:** Combined WTP total (`178 MLD`), 2016–2031 population scaling (`~1.55%/yr`), illustrative sectoral demand (`~190 MLD` using CPHEEO 135 LPCD norms), commercial benchmark comparisons, household consumption estimates, and RWH projections.
- **Simulated / Synthetic Demonstration Data:** Locality Risk Index scores (`0–100`), Prediction scenario outputs & Locality Pressure Watch cards, FairShare locality demands/tanker trips, and Citizen Help demo reports (`DEMO-101`+).
- **Explicitly Not Fabricated:** No 79-ward polygon boundaries, underground pipe networks, municipal OHT GPS coordinates, or live tap-pressure telemetry are invented.

---

## 6. Prediction Methodology & Limitations

- **Water Balance Equations (`js/models.js`):**
  - `Produced Supply (MLD) = 178 × (1 + supplyVarPct / 100)`
  - `Net Delivered Supply (MLD) = Produced Supply × (1 - nrwPct / 100)`
  - `Simulated Demand (MLD) = 190 × (1 + popGrowthPct / 100) × seasonMult`
  - `Balance (MLD) = Net Delivered Supply - Simulated Demand`
- **Risk Index Formula:** `0.35 × SourceVulnerability + 0.25 × AquiferProxy + 0.20 × DemandDensity + 0.20 × ReliabilityGap` (`≥ 65` High, `45–64` Medium, `< 45` Low — all labelled *Modelled*).
- **FairShare Conservation Invariant:** Every allocation mode (`equal`, `demand`, `priority`) tracks remaining supply step-by-step and enforces `totalAllocated <= availableMld`.
- **Limitations:** NRW is applied uniformly across the city in the simplified prediction model; hourly OHT pressure dynamics, localized pipe bursts, and private borewell metering are not modelled.

---

## 7. Installation & Local Setup

No build tools, package managers, or API keys are required.

1. **Quickest Option:** Double-click `index.html` to open directly in Chrome, Edge, or Firefox.
2. **Local HTTP Server Option (Recommended):**
   - **With Python:**
     ```powershell
     python -m http.server 8000
     ```
   - **Or with PowerShell (.NET `HttpListener`, no extra installs):** Open the project folder and serve `index.html` over `http://localhost:8765/`.
3. Open `http://localhost:8000` (or `8765`) in your browser.

---

## 8. Project Structure

- `index.html` — 9-section responsive civic interface + floating AquaAssist drawer
- `styles.css` — Civic-tech theme, responsive grid breakpoints, data-type badges
- `data/jabalpur_data.js` — Single source of truth with source/date/coverage/dataType metadata
- `i18n/translations.js` — Complete English (`en`) and Hindi (`hi`) dictionary
- `js/models.js` — Risk, Prediction, FairShare, Household Usage, and RWH math
- `js/charts.js` — Chart.js rendering + offline fallback
- `js/map.js` — Leaflet map with 7 layers + Risk Index overlay
- `js/aquaassist.js` — Local data-grounded English/Hindi/Hinglish assistant
- `js/app.js` — UI state, navigation, calculators, tables, and local demo reporting
- `PROMPTS.md` — Transparent log of AI-assisted development prompts and iterations

---

## 9. Future Improvements

- Integrate official JMC / Smart City Jabalpur open APIs for live reservoir levels, OHT schedules, and verified ward GeoJSON boundaries.
- Connect Citizen Help reporting to an official municipal grievance webhook (with explicit user consent).
- Add an optional backend proxy for a live LLM integration in AquaAssist while keeping API credentials server-side.
