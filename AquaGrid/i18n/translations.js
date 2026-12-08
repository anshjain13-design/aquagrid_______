/**
 * AquaGrid Jabalpur — Complete English & Hindi Translation Dictionary
 */

window.AQUAGRID_I18N = {
  en: {
    brand: {
      title: 'AquaGrid Jabalpur',
      subtitle: 'Public Water Intelligence & Transparency Platform'
    },
    nav: {
      menu: 'Menu',
      home: 'Home',
      statistics: 'Statistics',
      map: 'City Map',
      risk: 'Water Risk Index',
      predictions: 'Predictions',
      fairshare: 'FairShare',
      conservation: 'Usage & Rainwater',
      aquaassist: 'AquaAssist AI',
      help: 'Citizen Help',
      about: 'About & Sources'
    },
    sectionNames: {
      home: 'Home',
      statistics: 'Statistics',
      map: 'City Map',
      risk: 'Water Risk Index',
      predictions: 'Predictions',
      fairshare: 'FairShare Simulator',
      conservation: 'Usage & Rainwater',
      help: 'Citizen Help',
      about: 'About & Sources'
    },
    banner: {
      honesty:
        'Every number on AquaGrid Jabalpur is tagged with its source, date, unit, coverage, and data type. Modelled or simulated outputs are clearly separated from verified government records.'
    },
    dataType: {
      verified: 'Verified Current',
      historical: 'Historical',
      calculated: 'Calculated',
      estimated: 'Estimated',
      simulated: 'Simulated / Modelled'
    },
    metaLabels: {
      source: 'Source',
      date: 'Date',
      unit: 'Unit',
      coverage: 'Coverage',
      whatShows: '1. What does it show?',
      whatMeans: '2. What does it mean?',
      whyMatters: '3. Why does it matter?'
    },
    home: {
      badge: 'JABALPUR WATER INTELLIGENCE • OPEN CIVIC DATA',
      heroTitle: "Understanding Jabalpur's Water. Building a Smarter Future.",
      heroDesc:
        'Explore water availability, demand, infrastructure, conservation, and local water risks through reliable public data, plain-language insights, and interactive tools.',
      ctaStats: 'Explore City Data',
      ctaMap: 'Explore City Map',
      ctaChat: 'Ask AquaAssist',
      heroNote: 'Figures combine verified public records, historical baseline reports, and clearly labelled modelled estimates.',
      heroSourceLink: 'View Data Sources →',
      contextTitle: 'Why AquaGrid Jabalpur Exists: From Disruptions to Resilience',
      contextDesc:
        'Civic news reports have documented recurring past water supply disruptions in Jabalpur during rising-main pipeline and valve repairs at plants like Ramnagara (120 MLD), as well as summer drawdowns in rain-fed reservoirs. AquaGrid turns public water data into clear citizen insights, fair tanker-sharing simulations, household conservation tools, and local rainwater planning.',
      kpiHeading: 'Key Jabalpur Water Facts at a Glance',
      systemTitle: "How Jabalpur's Water System Works",
      diagramBadge: 'Conceptual Flow Illustration',
      systemSubtitle: 'A step-by-step look at how raw river and reservoir water reaches homes and businesses across the city.',
      steps: [
        {
          title: 'Water Sources',
          desc: 'Narmada River (sustained by Bargi Dam), Khandari–Gaur, and Pariyat–Fagua reservoirs supply raw water.'
        },
        {
          title: 'Treatment Plants',
          desc: 'Major plants at Lalpur (97 MLD), Ranjhi (54 MLD installed), and Bhongadwar (27 MLD) filter and disinfect water.'
        },
        {
          title: 'OHT Storage',
          desc: 'Treated water is pumped into zonal Overhead Tanks (OHTs) to build gravity pressure before release.'
        },
        {
          title: 'Distribution Network',
          desc: 'Rising mains and pipes carry water to wards; UN-Habitat audits highlighted 33%–60% NRW loss in MP cities.'
        },
        {
          title: 'Homes & Businesses',
          desc: 'Intermittent piped supply (historically ~2–3 hrs/day) is backed by ~20 MLD municipal borewells and rainwater conservation.'
        }
      ],
      legendTitle: 'How to Read Our Data Labels',
      legendDesc: 'To avoid misinformation, every figure on this website carries one of these five honesty tags:',
      legendItems: [
        { type: 'verified', desc: 'Directly published official records or verified coordinates.' },
        { type: 'historical', desc: 'Real past data (e.g., Census 2011, UN-Habitat 2006–2010 WDM).' },
        { type: 'calculated', desc: 'Computed using transparent arithmetic from verified/historical inputs.' },
        { type: 'estimated', desc: 'Reasonable projection where current official counts are unavailable.' },
        { type: 'simulated', desc: 'Interactive scenario or risk model demonstration — not a live sensor.' }
      ]
    },
    stats: {
      title: 'Jabalpur Water Statistics',
      subtitle:
        'Verified municipal treatment capacities, storage context, UN-Habitat baseline audits, Census population anchors, CGWB groundwater balance, and IMD rainfall normals — each explained clearly.',
      storageCardTitle: 'Storage Infrastructure & Data Gap Summary',
      storageCardDesc:
        'Raw-water storage is anchored by Bargi Dam (3,920 MCM gross / 3,180 MCM live storage) alongside rain-fed Pariyat and Khandari reservoirs. Treated water is distributed through municipal Overhead Tanks (OHTs) referenced in JMC & AMRUT 2.0 plans, though a complete citywide OHT capacity & GPS registry is not openly published in machine-readable form.',
      chart1Title: 'Water Treatment Plant Capacities & Baseline Supply',
      chart1Meta: 'Source: JMC / UN-Habitat / AMRUT Reports • Date: 2006–2023 • Unit: MLD • Coverage: 3 Major WTPs',
      chart1Explain: {
        shows: 'Installed treatment capacity (178 MLD combined) compared with UN-Habitat reported historical utilized output (~130 MLD).',
        means: 'Building a plant does not automatically deliver full capacity if raw reservoir inflow drops or pipes leak.',
        matters: 'Improving raw-water reliability at Ranjhi/Pariyat and reducing leaks unlocks water already built into existing plants.'
      },
      chart2Title: 'Estimated Water Demand vs. Delivered Supply',
      chart2Meta: 'Source: Calculated from Census/CPHEEO 135 LPCD norms & UN-Habitat baseline • Date: 2026 Est. / 2006–2010 Base • Unit: MLD • Coverage: JMC Urban Area',
      chart2Explain: {
        shows: 'Illustrative city demand across residential, public-service, commercial, and industrial sectors (~190 MLD gross) versus historical municipal baseline (~150 MLD before losses).',
        means: 'Once 33%–60% Non-Revenue Water losses occur, actual water reaching taps falls well below ideal 135 LPCD norms.',
        matters: 'Cutting pipe leakage is just as urgent as finding new water sources.'
      },
      chart3Title: 'CGWB District Groundwater Recharge vs. Extraction',
      chart3Meta: 'Source: Central Ground Water Board (CGWB) • Date: Dynamic Assessment • Unit: Hectare-Meters (ha.m) • Coverage: Jabalpur District (5,211 sq. km)',
      chart3Explain: {
        shows: 'District annual recharge (61,273–64,498 ha.m), net extractable water (59,613–61,296 ha.m), and total extraction (31,449–34,077 ha.m).',
        means: 'Extraction is 51.3%–55.6% of recharge, keeping Jabalpur District in the "Safe" category (<70%).',
        matters: 'Overall district groundwater is safe, but dense city wards and hard-rock uplands still need rainwater harvesting to prevent summer borewell drops.'
      },
      chart4Title: 'Census Baseline vs. Projected Urban Water Need',
      chart4Meta: 'Source: Census of India (2011) + Calculated ~1.55%/yr urban growth • Date: 2011–2031 • Unit: Lakhs & MLD • Coverage: JMC Proper',
      chart4Explain: {
        shows: 'Verified 2011 population (10.56 lakh) alongside illustrative growth projections to 2031 and corresponding 135 LPCD demand.',
        means: 'Even moderate city growth steadily raises daily water requirements from ~143 MLD in 2011 toward ~194 MLD by 2031.',
        matters: 'Long-term Smart City and AMRUT upgrades must plan ahead for growing neighborhoods, not just 2011 numbers.'
      },
      chart5Title: 'Jabalpur Normal Monthly Rainfall (IMD Seasonal Context)',
      chart5Meta: 'Source: IMD / Agri-Climatic Normals • Date: Long-Term Normal • Unit: mm (Annual Normal: 1,331.1 mm) • Coverage: Jabalpur Region',
      chart5Explain: {
        shows: 'Monthly normal rainfall across 12 months, highlighting the intense June–September monsoon peak (~91% of annual rain).',
        means: 'Rain-fed reservoirs like Pariyat and Khandari receive almost all their annual inflow during just 4 months, while April–May are very dry.',
        matters: 'Capturing rooftop rainwater during June–September can offset dry summer borewell stress.'
      },
      toggleTable: 'Show/Hide Table',
      askChart: 'Ask AquaAssist',
      tableHeaders: {
        plant: 'Treatment Plant',
        installed: 'Installed (MLD)',
        utilized: 'Historical Utilized (MLD)',
        rawSource: 'Raw Water Source',
        sector: 'Sector',
        demand: 'Est. Demand (MLD)',
        share: 'Share (%)',
        metric: 'CGWB Metric',
        range: 'Published Range (ha.m)',
        midpoint: 'Chart Midpoint (ha.m)',
        year: 'Year / Basis',
        population: 'Population (Lakhs)',
        waterNeed: '135 LPCD Need (MLD)',
        month: 'Month',
        rainfall: 'Normal Rainfall (mm)'
      },
      chartLabels: {
        installed: 'Installed Capacity (MLD)',
        utilized: 'Historical Utilized (MLD)',
        demand: 'Estimated Demand (MLD)',
        recharge: 'Annual Recharge (midpoint ha.m)',
        extractable: 'Net Extractable (midpoint ha.m)',
        extraction: 'Total Extraction (midpoint ha.m)',
        popLakhs: 'Population (Lakhs)',
        needMld: '135 LPCD Water Need (MLD)',
        rainfallMm: 'Normal Rainfall (mm)'
      },
      fallbackNote: 'Chart library unavailable offline — showing exact data values in text:'
    },
    map: {
      title: 'Jabalpur Water & Zone Map',
      subtitle:
        'Verified dams, water treatment plants, storage reservoirs, and major residential, commercial, industrial, and public-service localities.',
      gapTitle: 'Map Data Honesty Notice:',
      gapDesc:
        'Official 79-ward polygon shapefiles, complete OHT locations, and underground pipeline routes are not publicly published in open machine-readable form. Zone circles shown here represent approximate locality areas around verified landmarks — not official ward boundaries or live pipe networks.',
      layersTitle: 'Map Layers',
      layerSource: 'Dams & Water Sources',
      layerWtp: 'Water Treatment Plants (WTP)',
      layerStorage: 'Storage Reservoirs (OHTs unpublished)',
      layerResidential: 'Residential Localities',
      layerCommercial: 'Commercial Hubs',
      layerIndustrial: 'Industrial Areas',
      layerPublic: 'Public-Service Zones',
      layerRiskOverlay: 'Color zones by Modelled Risk Index',
      clickHint: 'Click any marker or zone circle on the map to inspect its coordinates, source, and modelled risk details.',
      askAboutArea: 'Ask AquaAssist About This Area',
      popupCoord: 'Coordinates',
      popupZoneType: 'Zone Type',
      popupRisk: 'Modelled Risk',
      popupCoverage: 'Data Coverage',
      storageNoteLabel: 'Storage Infrastructure Note',
      storageGapText: 'Verified raw-water reservoir storage. Municipal Overhead Tank (OHT) coordinates are not openly published, so none are fabricated on this map.',
      zoneTypes: {
        source: 'Water Source / Dam',
        wtp: 'Treatment Plant (WTP)',
        storage: 'Storage Reservoir',
        residential: 'Residential',
        commercial: 'Commercial',
        industrial: 'Industrial',
        public: 'Public-Service'
      },
      offlineMsg: 'Interactive map tiles require an internet connection. Verified coordinates and zone details remain available in the Water Risk Index table.'
    },
    risk: {
      title: 'Modelled Water Risk Index',
      subtitle:
        'Transparent locality risk scoring to help citizens understand structural stress factors — never a claim of confirmed real-time shortage.',
      disclaimerTitle: 'Important: Modelled Demonstration Only',
      disclaimerDesc:
        'Because live ward-level tap pressure and daily reservoir sensors are not publicly available, this index is a modelled estimate based on documented source vulnerability, aquifer type, demand density, and historical supply reliability. High modelled risk does NOT confirm a current outage today.',
      criteriaTitle: 'Transparent Risk Formula (Weights Total = 100%)',
      explainBtn: 'Explain Risk Model',
      tableTitle: 'Locality Risk Breakdown & Data Uncertainty',
      colLocality: 'Locality / Zone',
      colType: 'Zone Type',
      colScore: 'Model Score',
      colLevel: 'Risk Level',
      colReason: 'Why This Classification?',
      colCoverage: 'Data Coverage & Uncertainty',
      levels: {
        high: 'High (Modelled)',
        medium: 'Medium (Modelled)',
        low: 'Low (Modelled)'
      }
    },
    pred: {
      title: 'Water Supply & Demand Predictions',
      subtitle:
        "Adjust seasonal/supply reduction, population growth, pipe leakage (NRW), and summer heat to explore how Jabalpur's daily water balance and simulated locality stress change.",
      controlsTitle: 'Scenario Controls',
      sliderSupply: 'Seasonal / Supply Availability Change',
      sliderSupplyHint: 'Simulates weak monsoon or plant/main supply reduction (-35%) to good inflow (+20%).',
      sliderPop: 'Urban Population Growth (vs. 2026 Est.)',
      sliderPopHint: 'Explore 0% to +40% future population demand.',
      sliderNrw: 'Distribution Loss / NRW Rate',
      sliderNrwHint: 'UN-Habitat reported 33%–60% NRW in MP cities; lowering this saves water.',
      sliderSeason: 'Seasonal Demand Multiplier',
      sliderSeasonHint: 'Peak summer increases household & evaporation demand.',
      resetBtn: 'Reset to Baseline',
      outputTitle: 'Simulated Daily Water Balance (MLD)',
      kpiGross: 'Raw / Produced Supply',
      kpiNet: 'Net Delivered After Loss',
      kpiDemand: 'Simulated Total Demand',
      kpiBalance: 'Surplus / Deficit',
      deficitLabel: 'Simulated Deficit',
      surplusLabel: 'Simulated Surplus',
      chartLabels: {
        produced: 'Produced Supply (MLD)',
        netDelivered: 'Net Delivered (MLD)',
        demand: 'Projected Demand (MLD)'
      },
      explainTemplate: {
        shows: 'Compares simulated treated production ({prod} MLD), net water reaching taps after {nrw}% NRW loss ({net} MLD), and total demand ({dem} MLD).',
        meansSurplus: 'Under these assumptions, delivered water meets projected demand with a {gap} MLD buffer.',
        meansDeficit: 'Under these assumptions, city demand exceeds net delivered water by {gap} MLD — showing pressure from losses, growth, or supply cuts.',
        matters: 'Notice how reducing pipe leakage (NRW) rapidly boosts net delivered water without needing new dams.'
      },
      assumptionsTitle: 'Model Assumptions & Limitations',
      assumptions: [
        'Baseline production is anchored around 178 MLD documented WTP capacity (with ~150 MLD historical surface + groundwater baseline reference).',
        'Baseline 2026 urban demand (~190 MLD across sectors) is an estimated projection, not metered consumption.',
        'NRW is applied uniformly across the city network in this simplified model; actual ward losses vary.',
        'Does not model hour-by-hour OHT pressure or real-time pipe bursts.'
      ],
      alertsTitle: 'Simulated Locality Shortage Pressure Watch',
      alertBadge: 'Simulated Alert (Not Official Forecast)',
      alertsDesc:
        'These notifications dynamically reflect the scenario sliders above. They illustrate relative vulnerability and are NOT official municipal warnings.',
      alertScoreLabel: 'Scenario Stress',
      alertBaseLabel: 'Baseline',
      alertMessages: {
        high: 'Simulated High Pressure: Vulnerable to deficit under current loss/supply assumptions.',
        medium: 'Simulated Watch: Moderate sensitivity if summer peak or maintenance occurs.',
        low: 'Simulated Low Pressure: Relatively buffered under current scenario inputs.'
      }
    },
    fair: {
      title: 'FairShare Water & Tanker Allocation Simulator',
      subtitle:
        'Compare equal distribution against demand-based and priority-based sharing across city sectors and Jabalpur localities.',
      simNoticeTitle: 'Simulation Notice:',
      simNoticeDesc:
        'This simulator explores possible allocation policies during shortages or plant repairs. It is a demonstration tool and does NOT issue real municipal tanker dispatches.',
      controlsTitle: 'Allocation Controls',
      scopeLabel: 'Simulation View',
      scopeSector: 'Citywide Sectors (190 MLD baseline)',
      scopeLocality: 'Key Localities & Tanker Relief (116 MLD est.)',
      availableSupply: 'Total Available Delivered Supply',
      conservationNote: 'Hard Rule: Total allocated water can NEVER exceed available supply.',
      tankerCapLabel: 'Simulated Relief Tanker Size',
      modeLabel: 'Allocation Strategy',
      modeEqual: 'Equal Share',
      modeDemand: 'Demand-Proportional',
      modePriority: 'Priority-Based FairShare (Essential & Homes first)',
      resetInputsBtn: 'Reset Demands & Priorities',
      invariantText: 'Conservation Check Passed: Allocated {alloc} MLD ≤ Available {avail} MLD',
      resultTitle: 'Allocation vs. Estimated Demand (MLD)',
      localityResultTitle: 'Locality Allocation & Simulated Tanker Trips',
      colSector: 'Sector / Locality',
      colDemand: 'Est. Demand (MLD)',
      colPriority: 'Priority Weight',
      colAllocated: 'Allocated (MLD)',
      colShortage: 'Shortage (MLD)',
      colTankers: 'Est. Tanker Trips',
      colMet: '% Demand Met',
      customInputsHint: 'Tip: Adjust any demand (MLD) or priority weight in the table below to test custom scenarios.',
      tankerSummary: 'Total Unmet Shortage: {shortage} MLD ≈ {trips} simulated {cap} KL tanker trips/day (Demo estimate)',
      chartLabels: {
        demand: 'Estimated Demand (MLD)',
        allocated: 'FairShare Allocated (MLD)'
      },
      explain: {
        shows: 'Compares {totalDem} MLD of estimated demand against {avail} MLD of available supply under the "{mode}" rule.',
        meansEqual: 'Equal splits ignore population or criticality, over-allocating smaller users while leaving larger homes or hospitals short.',
        meansDemand: 'Demand-proportional sharing spreads shortages evenly (%) across all participants.',
        meansPriority: 'Priority mode protects hospitals/public services and residential drinking water first during scarcity, while commercial/industrial units absorb larger cuts.',
        matters: 'Transparent sharing rules help citizens and planners agree on fair drought or repair contingency plans before a crisis hits.'
      }
    },
    cons: {
      title: 'Household Usage, Rainwater Planner & Conservation',
      subtitle:
        'Estimate your daily household water footprint, compare against residential & commercial benchmarks, calculate Jabalpur rooftop rainwater harvesting potential, and explore saving steps.',
      usageTitle: 'Household Water Consumption Calculator',
      userEstimateBadge: 'User-Entered Estimate',
      usageDesc:
        "Adjust your family's typical daily habits to compare per-person use (LPCD) against India's 135 LPCD CPHEEO urban norm and commercial benchmarks.",
      lblMembers: 'Family Members',
      lblBathing: 'Bathing (L / person / day)',
      lblToilet: 'Toilet / Flushing (L / person / day)',
      lblLaundry: 'Laundry (L / household / day)',
      lblKitchen: 'Cooking & Drinking (L / household / day)',
      lblCleaning: 'Cleaning / Garden / Car Wash (L / day)',
      lblWaste: 'Estimated Dripping Taps / Tank Overflow / RO Reject Waste (L / day)',
      kpiDaily: 'Daily Household Use',
      kpiMonthly: 'Monthly Consumption',
      kpiLpcd: 'Per Person (LPCD)',
      kpiSavings: 'Est. Conservation Savings',
      chartLabels: {
        bathing: 'Bathing',
        toilet: 'Toilet/Flush',
        laundry: 'Laundry',
        kitchen: 'Kitchen/Drink',
        cleaning: 'Cleaning/Garden',
        waste: 'Leaks/Waste'
      },
      feedbackNormAbove: 'Your estimated use is {lpcd} LPCD ({pct}% above the 135 LPCD CPHEEO urban norm). Fixing leaks and reducing bathing/cleaning waste could save ~{saveDay} L/day (~{saveMonth} L/month).',
      feedbackNormWithin: 'Your estimated use is {lpcd} LPCD, which is within India\'s 135 LPCD urban norm! Addressing leaks/waste could still save ~{saveDay} L/day (~{saveMonth} L/month).',
      compareTitle: 'Residential vs. Commercial Benchmark Comparison (Estimated)',
      compareDesc:
        'Your household ({hhDaily} L/day | {hhMonthly} KL/mo) vs. CPHEEO 4-person standard ({normDaily} L/day | {normMonthly} KL/mo), an illustrative small shop/office (~450 L/day | 13.5 KL/mo), and a small clinic/eatery (~1,200 L/day | 36.0 KL/mo).',
      rwhTitle: 'Jabalpur Rainwater Harvesting (RWH) Planner',
      rwhFormulaText: 'Formula: Potential Annual Collection (Litres) = Roof Area (m²) × Annual Rainfall (mm) × Collection Efficiency.',
      lblRoofArea: 'Roof Area (sq. metres, m²)',
      lblRainfall: 'Annual Rainfall (mm)',
      lblRoofType: 'Roof Material / Collection Efficiency',
      effMetal: 'Metal Sheet Roof (85% efficiency)',
      effRcc: 'Concrete / RCC Flat Roof (80% efficiency)',
      effTiled: 'Tiled / Sloped Roof (70% efficiency)',
      rwhKpiAnnualL: 'Est. Annual Collection',
      rwhKpiAnnualKl: 'Volume in Kilolitres',
      rwhKpiCoverage: 'Est. Household Need Offset',
      rwhChartLabel: 'Est. Monthly Harvestable Rainwater (Litres)',
      rwhFeedbackText:
        'Estimate only: A {area} m² roof at {eff}% efficiency under {rain} mm rainfall could collect ~{litres} L/year ({kl} KL) — enough to offset ~{cov}% of your estimated annual household demand and recharge local groundwater during June–September.',
      recTitle: 'Practical Water Conservation Guide for Jabalpur',
      recCards: [
        {
          title: 'Stop Tank Overflows & Dripping Taps',
          items: [
            'Install a simple ₹250–₹400 automatic float switch on rooftop tanks to stop daily morning overflows.',
            'A single slow-dripping tap can waste 15–30 litres/day (450–900 litres/month).'
          ]
        },
        {
          title: 'Reuse RO Reject & Greywater',
          items: [
            'Collect RO purifier reject water in a drum for floor mopping, toilet flushing, or outdoor plants.',
            'Use a bucket instead of a running hose for washing vehicles and courtyards (saves 100+ litres per wash).'
          ]
        },
        {
          title: 'Monsoon Rooftop Harvesting',
          items: [
            'Route clean roof downpipes through a simple first-flush sand/gravel filter into a recharge pit or sump.',
            'Over 90% of Jabalpur rainfall arrives in June–September — storing or recharging it protects summer borewells.'
          ]
        }
      ]
    },
    chat: {
      title: 'AquaAssist — Jabalpur Water Assistant',
      subtitle:
        'Ask questions in English, हिन्दी, or Hinglish. Answers use the verified and clearly labelled data on this website.',
      demoBadge: 'Local Data-Grounded Demo Assistant (No External Paid AI API)',
      langSupport: 'English • हिन्दी • Hinglish',
      placeholder: "Ask about Jabalpur water, Bargi, Ranjhi risk, RWH, or 'paani kahan se aata hai'...",
      send: 'Send',
      contextPrefix: 'Context',
      welcome:
        'Namaste! I am AquaAssist (Local Data-Grounded Demo). Ask me in English, हिन्दी, or Hinglish about Jabalpur water sources, WTP capacities, groundwater, modelled locality risks, RWH, or how to read any chart.',
      prompts: [
        'Where does Jabalpur get its water?',
        'Explain Ranjhi modelled risk',
        'Explain Ramnagara disruption context',
        'जबलपुर की पानी आपूर्ति क्षमता कितनी है?',
        'paani kam aaye ya leak ho to kya kare?'
      ]
    },
    help: {
      title: 'Citizen Help & Demo Issue Reporting',
      subtitle:
        'Practical steps for suspected pipeline leaks, supply disruption, low water pressure, water wastage, and water quality concerns — plus a local demonstration issue logger.',
      noticeTitle: 'Important Disclaimer:',
      noticeDesc:
        "AquaGrid Jabalpur is an independent informational platform. It is NOT connected to JMC's complaint system and cannot submit official municipal tickets on your behalf. For real issues, contact JMC Ward Offices or MP CM Helpline (181).",
      cards: [
        {
          title: '1. Pipeline Leakage',
          items: [
            'Check whether water is flowing continuously on a road or near a meter/valve.',
            'Take a clear photo/video with the nearest public landmark or street name.',
            'Report directly through official channels: Jabalpur Municipal Corporation (JMC) ward office or MP CM Helpline (181).'
          ]
        },
        {
          title: '2. Supply Disruption',
          items: [
            'Check if scheduled maintenance (such as rising-main/valve repair) has been announced by JMC.',
            'Confirm with neighbors whether the full street is affected before ordering private tankers.',
            'Contact JMC Water Works / Ward Office or MP CM Helpline (181) for official restoration updates.'
          ]
        },
        {
          title: '3. Low Water Pressure',
          items: [
            'Verify with 2–3 neighbors whether the drop is street-wide or limited to your house line.',
            'Inspect your household gate valve, sediment strainer, and rooftop tank float valve for blockages.',
            'Note the supply timing window; tail-end areas often experience pressure drops first.'
          ]
        },
        {
          title: '4. Water Wastage & Overflows',
          items: [
            'Install a float switch on overhead tanks and repair leaking joints immediately.',
            'Avoid washing driveways or cars with open hoses; use buckets and reuse RO reject water.',
            'Report public standpost or broken municipal valve wastage to JMC Ward staff.'
          ]
        },
        {
          title: '5. Water Quality Concerns',
          items: [
            'If tap water looks muddy, discolored, or smells unusual, stop drinking it immediately.',
            'Boil water for at least 1–3 minutes or use a verified purifier until cleared.',
            'Alert your JMC ward office immediately so engineers can inspect nearby sewer-water line cross-connections.'
          ]
        }
      ],
      formTitle: 'Log a Demonstration Water Issue',
      demoOnlyBadge: 'DEMO ONLY (Local Browser)',
      privacyNote:
        'Privacy Notice: Do NOT enter your name, phone number, Aadhaar, or home address. Entries stay only in your browser for hackathon demonstration.',
      lblCategory: 'Issue Category',
      catLeakage: 'Pipeline Leakage',
      catDisruption: 'Water Supply Disruption',
      catPressure: 'Low Water Pressure',
      catWastage: 'Water Wastage / Overflow',
      catQuality: 'Water Quality / Contamination',
      catDamage: 'Suspected Valve / Infrastructure Damage',
      lblLocality: 'Locality / Zone',
      lblDesc: 'Short Description',
      descPlaceholder: 'e.g., Water leaking near main road junction...',
      lblLandmark: 'Public Landmark (Optional, no personal address)',
      landmarkPlaceholder: 'e.g., Near bus stop / market chowk',
      submitBtn: 'Log Demonstration Report',
      confirmMsg: 'Demo report {id} saved locally in your browser (NOT sent to JMC).',
      dashTitle: 'Demonstration Issue Dashboard',
      resetDemoBtn: 'Reset Demo Data',
      kpiTotal: 'Total Demo Logs',
      kpiHigh: 'High Priority',
      kpiTopCat: 'Top Category',
      colId: 'ID',
      colCat: 'Category',
      colLoc: 'Locality',
      colPriority: 'Priority',
      colStatus: 'Status',
      priorities: { High: 'High', Medium: 'Medium', Low: 'Low' },
      statusDemo: 'Demo Logged (Local)'
    },
    about: {
      title: 'About AquaGrid Jabalpur & Data Transparency',
      subtitle:
        'How statistics, risk scores, predictions, and allocations are built — plus our verified public references and honest limitations.',
      openDataBadge: 'Public Sources Documented',
      sourcesTitle: 'Verified & Historical Data Sources Registry',
      colSource: 'Source Name',
      colDate: 'Date / Period',
      colCoverage: 'Coverage',
      colType: 'Data Type',
      colDetails: 'Key Figures Used',
      cards: [
        {
          title: 'How Data Honesty Works',
          items: [
            'Every figure carries one of 5 tags: Verified Current, Historical, Calculated, Estimated, or Simulated.',
            'No live ward sensors, official 79-ward GeoJSON shapefiles, or underground pipe routes are fabricated.',
            'Past civic events like Ramnagara WTP maintenance disruptions are clearly labelled as historical context.'
          ]
        },
        {
          title: 'How Models & Simulators Work',
          items: [
            'Risk Index uses a transparent weighted sum (35% source + 25% aquifer + 20% density + 20% reliability).',
            'Predictions scale 178 MLD WTP capacity, NRW leakage %, population growth, and seasonal multipliers.',
            'FairShare enforces a strict rule: total allocated water can NEVER exceed available supply.'
          ]
        },
        {
          title: 'Known Jabalpur Data Gaps',
          items: [
            'No post-2011 official decennial Census or public ward-level metered water consumption logs.',
            'Complete municipal Overhead Tank (OHT) GPS coordinates & capacities are not openly published.',
            'AquaAssist runs locally on verified site data (no paid LLM API keys exposed in frontend code).'
          ]
        }
      ]
    },
    footer: {
      sources:
        'Primary Reference Sources: Census of India (2011), UN-Habitat Water for Asian Cities (Jabalpur WDM), JMC / AMRUT / MPUDC reports, Central Ground Water Board (CGWB), IMD Rainfall Normals, and OpenStreetMap.',
      disclaimer:
        'AquaGrid is an independent informational and simulation platform. Its estimates and predictions are not official government announcements or guaranteed real-time water conditions.'
    }
  },

  hi: {
    brand: {
      title: 'एक्वाग्रिड जबलपुर',
      subtitle: 'सार्वजनिक जल सूचना एवं पारदर्शिता मंच'
    },
    nav: {
      menu: 'मेनू',
      home: 'होम',
      statistics: 'आंकड़े',
      map: 'शहर का मानचित्र',
      risk: 'जल जोखिम सूचकांक',
      predictions: 'भविष्य अनुमान',
      fairshare: 'फेयरशेयर सिम्युलेटर',
      conservation: 'उपयोग व वर्षा जल',
      aquaassist: 'एक्वाअसिस्ट AI',
      help: 'नागरिक सहायता',
      about: 'परिचय व स्रोत'
    },
    sectionNames: {
      home: 'होम',
      statistics: 'आंकड़े',
      map: 'शहर का मानचित्र',
      risk: 'जल जोखिम सूचकांक',
      predictions: 'भविष्य अनुमान',
      fairshare: 'फेयरशेयर सिम्युलेटर',
      conservation: 'उपयोग व वर्षा जल',
      help: 'नागरिक सहायता',
      about: 'परिचय व स्रोत'
    },
    banner: {
      honesty:
        'एक्वाग्रिड जबलपुर पर प्रत्येक आंकड़े के साथ उसका स्रोत, तिथि, इकाई, क्षेत्र और डेटा प्रकार लिखा है। मॉडल या सिम्युलेटेड परिणामों को सत्यापित सरकारी आंकड़ों से स्पष्ट रूप से अलग रखा गया है।'
    },
    dataType: {
      verified: 'सत्यापित वर्तमान',
      historical: 'ऐतिहासिक डेटा',
      calculated: 'गणना आधारित',
      estimated: 'अनुमानित',
      simulated: 'सिम्युलेटेड / मॉडल'
    },
    metaLabels: {
      source: 'स्रोत',
      date: 'तिथि',
      unit: 'इकाई',
      coverage: 'क्षेत्र',
      whatShows: '1. यह क्या दिखाता है?',
      whatMeans: '2. इसका क्या अर्थ है?',
      whyMatters: '3. यह क्यों महत्वपूर्ण है?'
    },
    home: {
      badge: 'जबलपुर जल सूचना • खुला नागरिक डेटा',
      heroTitle: 'जबलपुर के जल को समझें। स्मार्ट भविष्य का निर्माण करें।',
      heroDesc:
        'विश्वसनीय सार्वजनिक आंकड़ों, सरल व्याख्याओं और इंटरैक्टिव टूल्स के माध्यम से जल उपलब्धता, मांग, बुनियादी ढांचे, संरक्षण और स्थानीय जोखिमों को जानें।',
      ctaStats: 'शहर के आंकड़े देखें',
      ctaMap: 'मानचित्र देखें',
      ctaChat: 'एक्वाअसिस्ट से पूछें',
      heroNote: 'आंकड़ों में सत्यापित सरकारी रिकॉर्ड, ऐतिहासिक रिपोर्ट और स्पष्ट रूप से लेबल किए गए मॉडल अनुमान शामिल हैं।',
      heroSourceLink: 'डेटा स्रोत देखें →',
      contextTitle: 'एक्वाग्रिड जबलपुर क्यों आवश्यक है: जल संकट से समाधान की ओर',
      contextDesc:
        'स्थानीय समाचार रिपोर्टों में रामनगरा (120 MLD) जैसे संयंत्रों की मुख्य पाइपलाइन व वाल्व मरम्मत के दौरान अस्थायी जल संकट तथा गर्मियों में वर्षा-आधारित बांधों का स्तर घटने की घटनाएं दर्ज हुई हैं। एक्वाग्रिड सार्वजनिक आंकड़ों को नागरिक समझ, टैंकर बंटवारा सिम्युलेशन, घरेलू बचत और वर्षा जल संचयन योजना में बदलता है।',
      kpiHeading: 'एक नज़र में जबलपुर के प्रमुख जल तथ्य',
      systemTitle: 'जबलपुर की जल आपूर्ति प्रणाली कैसे काम करती है',
      diagramBadge: 'संकल्पनात्मक प्रवाह चित्र',
      systemSubtitle: 'नदी और बांधों से कच्चा पानी शुद्ध होकर आपके घर व व्यवसाय तक कैसे पहुँचता है।',
      steps: [
        {
          title: 'जल स्रोत',
          desc: 'नर्मदा नदी (बरगी बांध से संपोषित), खंदारी–गौर और परियट–फगुआ जलाशय कच्चा पानी देते हैं।'
        },
        {
          title: 'शोधन संयंत्र (WTP)',
          desc: 'लालपुर (97 MLD), रांझी (54 MLD स्थापित) और भोंगाद्वार (27 MLD) संयंत्र पानी को शुद्ध व कीटाणुमुक्त करते हैं।'
        },
        {
          title: 'OHT टंकी भंडारण',
          desc: 'शुद्ध पानी को क्षेत्रीय ओवरहेड टैंकों (OHT) में पंप किया जाता है ताकि गुरुत्वाकर्षण से दबाव बने।'
        },
        {
          title: 'वितरण नेटवर्क',
          desc: 'पाइपलाइन से पानी वार्डों तक जाता है; UN-Habitat ने म.प्र. शहरों में 33%–60% जल हानि (NRW) दर्ज की।'
        },
        {
          title: 'घर व व्यवसाय',
          desc: 'नियमित घंटों की आपूर्ति (ऐतिहासिक ~2–3 घंटे/दिन) के साथ ~20 MLD नलकूपों व वर्षा जल संरक्षण का सहारा रहता है।'
        }
      ],
      legendTitle: 'हमारे डेटा लेबल कैसे पढ़ें',
      legendDesc: 'भ्रम से बचने के लिए वेबसाइट के हर आंकड़े पर इन पाँच ईमानदार टैग में से एक लगा है:',
      legendItems: [
        { type: 'verified', desc: 'आधिकारिक रूप से प्रकाशित डेटा या सत्यापित निर्देशांक।' },
        { type: 'historical', desc: 'वास्तविक पुराने रिकॉर्ड (जैसे जनगणना 2011, UN-Habitat 2006–2010)।' },
        { type: 'calculated', desc: 'सत्यापित/ऐतिहासिक आंकड़ों से पारदर्शी गणित द्वारा निकाला गया।' },
        { type: 'estimated', desc: 'जहाँ नवीनतम आधिकारिक गिनती उपलब्ध नहीं है वहाँ व्यावहारिक अनुमान।' },
        { type: 'simulated', desc: 'इंटरैक्टिव परिदृश्य या जोखिम मॉडल प्रदर्शन — यह लाइव सेंसर नहीं है।' }
      ]
    },
    stats: {
      title: 'जबलपुर जल आंकड़े',
      subtitle:
        'नगर निगम शोधन क्षमता, भंडारण स्थिति, UN-Habitat आधार ऑडिट, जनगणना आधार, CGWB भूजल संतुलन और IMD वर्षा आंकड़े — सरल व्याख्या सहित।',
      storageCardTitle: 'भंडारण ढांचा एवं डेटा अंतर सारांश',
      storageCardDesc:
        'कच्चे पानी का मुख्य भंडारण बरगी बांध (3,920 MCM कुल / 3,180 MCM जीवंत क्षमता) के साथ परियट व खंदारी बांधों में है। शुद्ध पानी नगर निगम ओवरहेड टैंकों (OHT) से वितरित होता है (JMC / AMRUT 2.0 रिपोर्टों में वर्णित), हालांकि सभी OHT की पूर्ण GPS व क्षमता सूची सार्वजनिक रूप से उपलब्ध नहीं है।',
      chart1Title: 'जल शोधन संयंत्र क्षमता व आधारभूत आपूर्ति',
      chart1Meta: 'स्रोत: JMC / UN-Habitat / AMRUT रिपोर्ट • तिथि: 2006–2023 • इकाई: MLD • क्षेत्र: 3 प्रमुख WTP',
      chart1Explain: {
        shows: 'स्थापित शोधन क्षमता (कुल 178 MLD) की तुलना UN-Habitat द्वारा दर्ज ऐतिहासिक उपयोग (~130 MLD) से करता है।',
        means: 'यदि बांध में पानी कम हो या पाइप में रिसाव हो, तो संयंत्र पूरी क्षमता पर पानी घरों तक नहीं पहुँचा पाता।',
        matters: 'रांझी/परियट की निर्भरता सुधारने और रिसाव रोकने से मौजूदा संयंत्रों से ही अधिक पानी मिल सकता है।'
      },
      chart2Title: 'अनुमानित जल मांग बनाम वितरित आपूर्ति',
      chart2Meta: 'स्रोत: जनगणना/CPHEEO 135 LPCD मानक व UN-Habitat आधार • तिथि: 2026 अनुमान / 2006–2010 आधार • इकाई: MLD • क्षेत्र: जबलपुर शहरी सीमा',
      chart2Explain: {
        shows: 'आवासीय, जन-सेवा, व्यावसायिक व औद्योगिक क्षेत्रों की अनुमानित मांग (~190 MLD) की तुलना ऐतिहासिक आपूर्ति (~150 MLD हानि से पहले) से करता है।',
        means: '33%–60% पाइप रिसाव/अराजस्व जल (NRW) घटने के बाद नलों तक पहुँचने वाला पानी 135 LPCD मानक से काफी कम रह जाता है।',
        matters: 'पाइप रिसाव रोकना नए जल स्रोत खोजने जितना ही आवश्यक है।'
      },
      chart3Title: 'CGWB जिला भूजल पुनर्भरण बनाम दोहन',
      chart3Meta: 'स्रोत: केंद्रीय भूमि जल बोर्ड (CGWB) • तिथि: गतिशील मूल्यांकन • इकाई: हेक्टेयर-मीटर (ha.m) • क्षेत्र: जबलपुर जिला (5,211 वर्ग किमी)',
      chart3Explain: {
        shows: 'जिले का वार्षिक पुनर्भरण (61,273–64,498 ha.m), शुद्ध उपलब्धता (59,613–61,296 ha.m) और कुल दोहन (31,449–34,077 ha.m)।',
        means: 'दोहन स्तर 51.3%–55.6% है, जिससे जबलपुर जिला "सुरक्षित (Safe)" श्रेणी (<70%) में आता है।',
        matters: 'समग्र जिला सुरक्षित है, लेकिन घने शहरी वार्डों व कठोर चट्टानी क्षेत्रों में गर्मियों की कमी रोकने हेतु वर्षा जल संचयन ज़रूरी है।'
      },
      chart4Title: 'जनगणना आधार बनाम अनुमानित शहरी जल आवश्यकता',
      chart4Meta: 'स्रोत: भारत की जनगणना (2011) + ~1.55%/वर्ष अनुमानित वृद्धि • तिथि: 2011–2031 • इकाई: लाख व MLD • क्षेत्र: JMC सीमा',
      chart4Explain: {
        shows: '2011 की सत्यापित जनसंख्या (10.56 लाख) के साथ 2031 तक का अनुमानित विस्तार और 135 LPCD के अनुसार जल मांग।',
        means: 'सामान्य शहरी वृद्धि से भी दैनिक आवश्यकता 2011 के ~143 MLD से बढ़कर 2031 तक ~194 MLD हो सकती है।',
        matters: 'स्मार्ट सिटी व AMRUT योजनाओं को केवल 2011 नहीं बल्कि भविष्य की आबादी के अनुसार तैयार रहना होगा।'
      },
      chart5Title: 'जबलपुर की सामान्य मासिक वर्षा (IMD मौसमी संदर्भ)',
      chart5Meta: 'स्रोत: IMD / कृषि-जलवायु सामान्य आंकड़े • तिथि: दीर्घकालिक सामान्य • इकाई: मिमी (वार्षिक: 1,331.1 मिमी) • क्षेत्र: जबलपुर क्षेत्र',
      chart5Explain: {
        shows: '12 महीनों की सामान्य वर्षा दिखाता है, जिसमें जून–सितंबर के मानसून में वर्ष की ~91% बारिश होती है।',
        means: 'परियट व खंदारी जैसे बांधों को लगभग पूरा पानी इन्हीं 4 महीनों में मिलता है, जबकि अप्रैल–मई बहुत शुष्क रहते हैं।',
        matters: 'मानसून में छत का पानी संचित करने से गर्मियों में बोरवेल पर दबाव कम होता है।'
      },
      toggleTable: 'तालिका दिखाएं/छिपाएं',
      askChart: 'एक्वाअसिस्ट से पूछें',
      tableHeaders: {
        plant: 'शोधन संयंत्र',
        installed: 'स्थापित (MLD)',
        utilized: 'ऐतिहासिक उपयोग (MLD)',
        rawSource: 'कच्चे पानी का स्रोत',
        sector: 'क्षेत्र',
        demand: 'अनुमानित मांग (MLD)',
        share: 'हिस्सा (%)',
        metric: 'CGWB मापदंड',
        range: 'प्रकाशित सीमा (ha.m)',
        midpoint: 'चार्ट मध्य मान (ha.m)',
        year: 'वर्ष / आधार',
        population: 'जनसंख्या (लाख)',
        waterNeed: '135 LPCD मांग (MLD)',
        month: 'माह',
        rainfall: 'सामान्य वर्षा (मिमी)'
      },
      chartLabels: {
        installed: 'स्थापित क्षमता (MLD)',
        utilized: 'ऐतिहासिक उपयोग (MLD)',
        demand: 'अनुमानित मांग (MLD)',
        recharge: 'वार्षिक पुनर्भरण (मध्य मान ha.m)',
        extractable: 'शुद्ध निकालने योग्य (मध्य मान ha.m)',
        extraction: 'कुल दोहन (मध्य मान ha.m)',
        popLakhs: 'जनसंख्या (लाख में)',
        needMld: '135 LPCD आवश्यकता (MLD)',
        rainfallMm: 'सामान्य वर्षा (मिमी)'
      },
      fallbackNote: 'चार्ट लाइब्रेरी ऑफ़लाइन उपलब्ध नहीं है — सटीक आंकड़े नीचे दिए गए हैं:'
    },
    map: {
      title: 'जबलपुर जल एवं क्षेत्र मानचित्र',
      subtitle:
        'सत्यापित बांध, जल शोधन संयंत्र, भंडारण जलाशय तथा प्रमुख आवासीय, व्यावसायिक, औद्योगिक और जन-सेवा क्षेत्र।',
      gapTitle: 'मानचित्र डेटा ईमानदारी सूचना:',
      gapDesc:
        'आधिकारिक 79-वार्ड सीमाएं (Shapefile), सभी OHT के सटीक निर्देशांक और भूमिगत पाइपलाइन मार्ग खुले डिजिटल रूप में उपलब्ध नहीं हैं। यहाँ दिखाए गए गोले सत्यापित स्थानों के आसपास अनुमानित क्षेत्र दर्शाते हैं — ये आधिकारिक वार्ड सीमाएं या लाइव पाइपलाइन नहीं हैं।',
      layersTitle: 'मानचित्र परतें',
      layerSource: 'बांध व जल स्रोत',
      layerWtp: 'जल शोधन संयंत्र (WTP)',
      layerStorage: 'भंडारण जलाशय (OHT स्थान अप्रकाशित)',
      layerResidential: 'आवासीय क्षेत्र',
      layerCommercial: 'व्यावसायिक केंद्र',
      layerIndustrial: 'औद्योगिक क्षेत्र',
      layerPublic: 'जन-सेवा क्षेत्र',
      layerRiskOverlay: 'मॉडल जोखिम रंग के अनुसार क्षेत्र दिखाएं',
      clickHint: 'निर्देशांक, स्रोत और मॉडल जोखिम विवरण देखने के लिए मानचित्र पर किसी भी बिंदु या गोले पर क्लिक करें।',
      askAboutArea: 'इस क्षेत्र के बारे में एक्वाअसिस्ट से पूछें',
      popupCoord: 'निर्देशांक',
      popupZoneType: 'क्षेत्र प्रकार',
      popupRisk: 'मॉडल जोखिम',
      popupCoverage: 'डेटा कवरेज',
      storageNoteLabel: 'भंडारण बुनियादी ढांचा सूचना',
      storageGapText: 'सत्यापित कच्चे पानी का जलाशय भंडारण। नगर निगम ओवरहेड टैंकों (OHT) के GPS खुले रूप में प्रकाशित नहीं हैं, इसलिए कोई काल्पनिक बिंदु नहीं बनाया गया है।',
      zoneTypes: {
        source: 'जल स्रोत / बांध',
        wtp: 'शोधन संयंत्र (WTP)',
        storage: 'भंडारण जलाशय',
        residential: 'आवासीय',
        commercial: 'व्यावसायिक',
        industrial: 'औद्योगिक',
        public: 'जन-सेवा'
      },
      offlineMsg: 'इंटरैक्टिव मानचित्र टाइल्स के लिए इंटरनेट आवश्यक है। सत्यापित निर्देशांक व क्षेत्र विवरण जल जोखिम तालिका में उपलब्ध हैं।'
    },
    risk: {
      title: 'मॉडल जल जोखिम सूचकांक',
      subtitle:
        'नागरिकों को संरचनात्मक दबाव कारक समझाने के लिए पारदर्शी जोखिम स्कोरिंग — यह किसी वर्तमान जल संकट की पुष्टि नहीं है।',
      disclaimerTitle: 'महत्वपूर्ण: केवल मॉडल आधारित प्रदर्शन',
      disclaimerDesc:
        'चूंकि वार्ड-स्तरीय लाइव नल दबाव या दैनिक जलाशय सेंसर सार्वजनिक रूप से उपलब्ध नहीं हैं, यह सूचकांक स्रोत संवेदनशीलता, भूजल प्रकार, मांग घनत्व और ऐतिहासिक विश्वसनीयता के आधार पर एक मॉडल अनुमान है। उच्च स्कोर का अर्थ आज की सुनिश्चित कटौती नहीं है।',
      criteriaTitle: 'पारदर्शी जोखिम सूत्र (कुल भार = 100%)',
      explainBtn: 'जोखिम मॉडल समझाएं',
      tableTitle: 'क्षेत्रवार जोखिम विवरण एवं डेटा अनिश्चितता',
      colLocality: 'क्षेत्र / इलाका',
      colType: 'क्षेत्र प्रकार',
      colScore: 'मॉडल स्कोर',
      colLevel: 'जोखिम स्तर',
      colReason: 'यह वर्गीकरण क्यों?',
      colCoverage: 'डेटा कवरेज व अनिश्चितता',
      levels: {
        high: 'उच्च (मॉडल)',
        medium: 'मध्यम (मॉडल)',
        low: 'कम (मॉडल)'
      }
    },
    pred: {
      title: 'जल आपूर्ति एवं मांग भविष्य अनुमान',
      subtitle:
        'वर्षा/आपूर्ति कटौती, जनसंख्या वृद्धि, पाइप रिसाव (NRW) और गर्मी के प्रभाव को बदलकर देखें कि जबलपुर का दैनिक जल संतुलन और सिम्युलेटेड क्षेत्रीय दबाव कैसे बदलता है।',
      controlsTitle: 'परिदृश्य नियंत्रण',
      sliderSupply: 'मौसमी / आपूर्ति उपलब्धता बदलाव',
      sliderSupplyHint: 'कमज़ोर मानसून या संयंत्र आपूर्ति कटौती (-35%) से अच्छे प्रवाह (+20%) तक का परीक्षण करें।',
      sliderPop: 'शहरी जनसंख्या वृद्धि (2026 अनुमान से आगे)',
      sliderPopHint: 'भविष्य की मांग में 0% से +40% वृद्धि देखें।',
      sliderNrw: 'वितरण हानि / रिसाव दर (NRW)',
      sliderNrwHint: 'UN-Habitat ने म.प्र. शहरों में 33%–60% NRW दर्ज किया; इसे घटाने से पानी बचता है।',
      sliderSeason: 'मौसमी मांग गुणक',
      sliderSeasonHint: 'भीषण गर्मी में घरेलू खपत और वाष्पीकरण बढ़ता है।',
      resetBtn: 'मूल स्थिति पर लौटें',
      outputTitle: 'सिम्युलेटेड दैनिक जल संतुलन (MLD)',
      kpiGross: 'उत्पादित आपूर्ति',
      kpiNet: 'रिसाव के बाद शुद्ध आपूर्ति',
      kpiDemand: 'सिम्युलेटेड कुल मांग',
      kpiBalance: 'अधिशेष / कमी',
      deficitLabel: 'सिम्युलेटेड कमी',
      surplusLabel: 'सिम्युलेटेड अधिशेष',
      chartLabels: {
        produced: 'उत्पादित आपूर्ति (MLD)',
        netDelivered: 'शुद्ध पहुँचा पानी (MLD)',
        demand: 'अनुमानित मांग (MLD)'
      },
      explainTemplate: {
        shows: 'सिम्युलेटेड शोधन ({prod} MLD), {nrw}% रिसाव हानि के बाद नलों तक पहुँचा पानी ({net} MLD) और कुल मांग ({dem} MLD) की तुलना करता है।',
        meansSurplus: 'इन परिस्थितियों में उपलब्ध आपूर्ति अनुमानित मांग को पूरा कर {gap} MLD अतिरिक्त बनाए रखती है।',
        meansDeficit: 'इन परिस्थितियों में मांग शुद्ध आपूर्ति से {gap} MLD अधिक है — जो रिसाव, वृद्धि या कटौती के दबाव को दर्शाता है।',
        matters: 'देखें कि बिना नया बांध बनाए केवल पाइप रिसाव (NRW) कम करने से शुद्ध पानी कितना बढ़ जाता है।'
      },
      assumptionsTitle: 'मॉडल की मान्यताएं व सीमाएं',
      assumptions: [
        'आधार उत्पादन 178 MLD प्रलेखित WTP क्षमता से जुड़ा है (ऐतिहासिक ~150 MLD आधार संदर्भ सहित)।',
        '2026 की शहरी मांग (~190 MLD) अनुमानित प्रक्षेपण है, न कि मीटर द्वारा मापी गई वास्तविक खपत।',
        'इस सरल मॉडल में NRW प्रतिशत पूरे शहर पर समान लागू होता है; वास्तविक वार्ड हानि भिन्न हो सकती है।',
        'यह मॉडल प्रति-घंटे टंकी दबाव या अचानक पाइप फूटने की घटनाओं की गणना नहीं करता।'
      ],
      alertsTitle: 'सिम्युलेटेड क्षेत्रीय जल दबाव निगरानी',
      alertBadge: 'सिम्युलेटेड चेतावनी (आधिकारिक पूर्वानुमान नहीं)',
      alertsDesc:
        'ये सूचनाएं ऊपर के स्लाइडर्स के अनुसार बदलती हैं। ये केवल सापेक्ष संवेदनशीलता दिखाती हैं, आधिकारिक नगर निगम चेतावनी नहीं हैं।',
      alertScoreLabel: 'परिदृश्य दबाव',
      alertBaseLabel: 'आधार',
      alertMessages: {
        high: 'सिम्युलेटेड उच्च दबाव: वर्तमान हानि/आपूर्ति स्थिति में कमी की उच्च संभावना।',
        medium: 'सिम्युलेटेड निगरानी: गर्मी के शिखर या मरम्मत में मध्यम संवेदनशीलता।',
        low: 'सिम्युलेटेड कम दबाव: वर्तमान परिदृश्य में अपेक्षाकृत सुरक्षित स्थिति।'
      }
    },
    fair: {
      title: 'फेयरशेयर जल एवं टैंकर आवंटन सिम्युलेटर',
      subtitle:
        'जब कुल आपूर्ति सीमित हो, तो शहर के क्षेत्रों व जबलपुर के इलाकों में बराबर बंटवारे, मांग-आधारित और प्राथमिकता-आधारित वितरण की तुलना करें।',
      simNoticeTitle: 'सिम्युलेशन सूचना:',
      simNoticeDesc:
        'यह सिम्युलेटर जल कमी या संयंत्र मरम्मत के दौरान संभावित वितरण नीतियों को समझने का एक प्रदर्शन है। यह वास्तविक नगर निगम टैंकर नहीं भेजता।',
      controlsTitle: 'आवंटन नियंत्रण',
      scopeLabel: 'सिम्युलेशन दृश्य',
      scopeSector: 'शहर-स्तरीय क्षेत्र (190 MLD आधार)',
      scopeLocality: 'प्रमुख इलाके व टैंकर राहत (116 MLD अनुमान)',
      availableSupply: 'कुल उपलब्ध शुद्ध आपूर्ति',
      conservationNote: 'कठोर नियम: कुल आवंटित पानी कभी भी उपलब्ध आपूर्ति से अधिक नहीं हो सकता।',
      tankerCapLabel: 'सिम्युलेटेड राहत टैंकर क्षमता',
      modeLabel: 'आवंटन रणनीति',
      modeEqual: 'समान हिस्सा',
      modeDemand: 'मांग के अनुपात में',
      modePriority: 'प्राथमिकता आधारित फेयरशेयर (अस्पताल व घर पहले)',
      resetInputsBtn: 'मांग व प्राथमिकता रीसेट करें',
      invariantText: 'संरक्षण जांच सफल: आवंटित {alloc} MLD ≤ उपलब्ध {avail} MLD',
      resultTitle: 'आवंटन बनाम अनुमानित मांग (MLD)',
      localityResultTitle: 'क्षेत्रवार आवंटन व सिम्युलेटेड टैंकर फेरे',
      colSector: 'क्षेत्र / इलाका',
      colDemand: 'अनुमानित मांग (MLD)',
      colPriority: 'प्राथमिकता भार',
      colAllocated: 'आवंटित (MLD)',
      colShortage: 'कमी (MLD)',
      colTankers: 'अनुमानित टैंकर फेरे',
      colMet: 'मांग पूर्ति %',
      customInputsHint: 'सुझाव: कस्टम परिदृश्य देखने के लिए नीचे तालिका में किसी भी मांग (MLD) या प्राथमिकता भार को बदलें।',
      tankerSummary: 'कुल अपूर्ण कमी: {shortage} MLD ≈ {trips} सिम्युलेटेड {cap} KL टैंकर फेरे/दिन (डेमो अनुमान)',
      chartLabels: {
        demand: 'अनुमानित मांग (MLD)',
        allocated: 'फेयरशेयर आवंटन (MLD)'
      },
      explain: {
        shows: '"{mode}" नियम के तहत {avail} MLD उपलब्ध आपूर्ति की तुलना कुल {totalDem} MLD अनुमानित मांग से करता है।',
        meansEqual: 'बराबर बंटवारे में कम मांग वाले क्षेत्रों को अतिरिक्त पानी मिलता है जबकि घने घरों या अस्पतालों में कमी रह जाती है।',
        meansDemand: 'मांग-आधारित बंटवारे में कमी का असर सभी पर समान प्रतिशत में पड़ता है।',
        meansPriority: 'प्राथमिकता नियम में संकट के समय अस्पताल, जन-सेवाएं व घरेलू पेयजल पहले सुरक्षित रहते हैं।',
        matters: 'पारदर्शी बंटवारा नियम सूखे या मरम्मत के समय नागरिकों के लिए न्यायसंगत योजना बनाने में मदद करते हैं।'
      }
    },
    cons: {
      title: 'घरेलू उपयोग, वर्षा जल संचयन एवं संरक्षण',
      subtitle:
        'अपने परिवार की दैनिक खपत का अनुमान लगाएं, आवासीय व व्यावसायिक उपयोग की तुलना करें, जबलपुर के लिए छत वर्षा जल संचयन की गणना करें और बचत के उपाय जानें।',
      usageTitle: 'घरेलू जल खपत कैलकुलेटर',
      userEstimateBadge: 'उपयोगकर्ता-प्रविष्ट अनुमान',
      usageDesc:
        'भारत के 135 LPCD शहरी मानक और व्यावसायिक मानकों से तुलना करने के लिए अपने परिवार की दैनिक आदतें बदलें।',
      lblMembers: 'परिवार के सदस्य',
      lblBathing: 'नहाना (लीटर / व्यक्ति / दिन)',
      lblToilet: 'शौचालय / फ्लश (लीटर / व्यक्ति / दिन)',
      lblLaundry: 'कपड़े धोना (लीटर / परिवार / दिन)',
      lblKitchen: 'खाना पकाना व पीना (लीटर / परिवार / दिन)',
      lblCleaning: 'सफाई / बागवानी / वाहन धुलाई (लीटर / दिन)',
      lblWaste: 'अनुमानित टपकते नल / टंकी ओवरफ्लो / RO अपशिष्ट (लीटर / दिन)',
      kpiDaily: 'दैनिक घरेलू उपयोग',
      kpiMonthly: 'मासिक खपत',
      kpiLpcd: 'प्रति व्यक्ति (LPCD)',
      kpiSavings: 'अनुमानित बचत क्षमता',
      chartLabels: {
        bathing: 'नहाना',
        toilet: 'शौचालय/फ्लश',
        laundry: 'कपड़े धोना',
        kitchen: 'रसोई/पीना',
        cleaning: 'सफाई/बगीचा',
        waste: 'रिसाव/बर्बादी'
      },
      feedbackNormAbove: 'आपका अनुमानित उपयोग {lpcd} LPCD है (135 LPCD CPHEEO मानक से {pct}% अधिक)। रिसाव रोकने और नहाने/सफाई में सुधार से ~{saveDay} लीटर/दिन (~{saveMonth} लीटर/माह) बच सकता है।',
      feedbackNormWithin: 'आपका अनुमानित उपयोग {lpcd} LPCD है, जो 135 LPCD शहरी मानक के भीतर है! फिर भी रिसाव/अपशिष्ट रोकने से ~{saveDay} लीटर/दिन (~{saveMonth} लीटर/माह) बच सकता है।',
      compareTitle: 'आवासीय बनाम व्यावसायिक उपयोग तुलना (अनुमानित मानक)',
      compareDesc:
        'आपका घर ({hhDaily} ली./दिन | {hhMonthly} KL/माह) बनाम 4-सदस्यीय CPHEEO मानक ({normDaily} ली./दिन | {normMonthly} KL/माह), एक छोटी दुकान/कार्यालय (~450 ली./दिन | 13.5 KL/माह) और छोटा क्लिनिक/भोजनालय (~1,200 ली./दिन | 36.0 KL/माह)।',
      rwhTitle: 'जबलपुर वर्षा जल संचयन (RWH) योजनाकार',
      rwhFormulaText: 'सूत्र: संभावित वार्षिक संग्रह (लीटर) = छत क्षेत्रफल (m²) × वार्षिक वर्षा (मिमी) × संग्रह दक्षता।',
      lblRoofArea: 'छत का क्षेत्रफल (वर्ग मीटर, m²)',
      lblRainfall: 'वार्षिक वर्षा (मिमी)',
      lblRoofType: 'छत की सतह / संग्रह दक्षता',
      effMetal: 'धातु की शीट छत (85% दक्षता)',
      effRcc: 'कंक्रीट / RCC समतल छत (80% दक्षता)',
      effTiled: 'खपरैल / ढलान वाली छत (70% दक्षता)',
      rwhKpiAnnualL: 'अनुमानित वार्षिक संग्रह',
      rwhKpiAnnualKl: 'किलोलीटर में मात्रा',
      rwhKpiCoverage: 'घरेलू आवश्यकता पूर्ति अनुमान',
      rwhChartLabel: 'अनुमानित मासिक संचयन योग्य वर्षा जल (लीटर)',
      rwhFeedbackText:
        'केवल अनुमान: {area} m² छत से {eff}% दक्षता और {rain} मिमी वर्षा पर सालाना ~{litres} लीटर ({kl} KL) पानी जमा हो सकता है — जो आपकी अनुमानित वार्षिक घरेलू मांग का ~{cov}% पूरा कर भूजल पुनर्भरण में मदद कर सकता है।',
      recTitle: 'जबलपुर के लिए व्यावहारिक जल संरक्षण मार्गदर्शिका',
      recCards: [
        {
          title: 'टंकी ओवरफ्लो व टपकते नल रोकें',
          items: [
            'छत की टंकी में ₹250–₹400 का ऑटोमैटिक फ्लोट स्विच लगवाएं ताकि रोज़ सुबह पानी बहना बंद हो।',
            'एक धीमा टपकता नल भी रोज़ 15–30 लीटर (450–900 लीटर/माह) पानी बर्बाद कर सकता है।'
          ]
        },
        {
          title: 'RO अपशिष्ट व ग्रेवाटर का पुनः उपयोग',
          items: [
            'RO प्यूरीफायर से निकलने वाले अतिरिक्त पानी को बाल्टी में इकट्ठा कर पोछा, फ्लश या पौधों में उपयोग करें।',
            'गाड़ी व आंगन धोने में पाइप की जगह बाल्टी का उपयोग करें (हर बार 100+ लीटर पानी बचता है)।'
          ]
        },
        {
          title: 'मानसूनी छत वर्षा जल संचयन',
          items: [
            'छत के पाइप को साधारण रेत-बजरी फिल्टर के जरिए रिचार्ज पिट या टैंक से जोड़ें।',
            'जबलपुर की 90% से अधिक बारिश जून–सितंबर में होती है — इसे संजोने से गर्मियों में बोरवेल सुरक्षित रहते हैं।'
          ]
        }
      ]
    },
    chat: {
      title: 'एक्वाअसिस्ट — जबलपुर जल सहायक',
      subtitle:
        'English, हिन्दी या Hinglish में प्रश्न पूछें। उत्तर इस वेबसाइट पर मौजूद सत्यापित और स्पष्ट रूप से लेबल किए गए डेटा पर आधारित हैं।',
      demoBadge: 'स्थानीय डेटा-आधारित डेमो सहायक (कोई बाहरी पेड AI API नहीं)',
      langSupport: 'English • हिन्दी • Hinglish',
      placeholder: 'जबलपुर के पानी, बरगी, रांझी जोखिम, RWH या समस्या के बारे में पूछें...',
      send: 'भेजें',
      contextPrefix: 'संदर्भ',
      welcome:
        'नमस्ते! मैं एक्वाअसिस्ट (स्थानीय डेटा-आधारित डेमो सहायक) हूँ। आप मुझसे English, हिन्दी या Hinglish में जबलपुर के जल स्रोतों, WTP क्षमता, भूजल स्थिति, मॉडल जोखिम, RWH या चार्ट के बारे में पूछ सकते हैं।',
      prompts: [
        'जबलपुर को पानी कहाँ से मिलता है?',
        'रांझी का मॉडल जोखिम समझाएं',
        'रामनगरा संदर्भ समझाएं',
        'Where does Jabalpur get its water?',
        'पानी कम आए या लीकेज हो तो क्या करें?'
      ]
    },
    help: {
      title: 'नागरिक सहायता एवं डेमो समस्या रिपोर्टिंग',
      subtitle:
        'पाइप रिसाव, आपूर्ति बाधा, कम दबाव, पानी की बर्बादी और गुणवत्ता संबंधी समस्याओं के लिए व्यावहारिक कदम — तथा एक स्थानीय डेमो रिपोर्टिंग डैशबोर्ड।',
      noticeTitle: 'महत्वपूर्ण अस्वीकरण:',
      noticeDesc:
        'एक्वाग्रिड जबलपुर एक स्वतंत्र सूचनात्मक मंच है। यह नगर निगम (JMC) के शिकायत पोर्टल से जुड़ा नहीं है और आपकी ओर से आधिकारिक शिकायत दर्ज नहीं कर सकता। वास्तविक शिकायत के लिए JMC वार्ड कार्यालय या म.प्र. सीएम हेल्पलाइन (181) से संपर्क करें।',
      cards: [
        {
          title: '1. पाइपलाइन रिसाव',
          items: [
            'जांचें कि क्या सड़क, मीटर या वाल्व के पास लगातार पानी बह रहा है।',
            'नजदीकी सार्वजनिक लैंडमार्क या गली के नाम के साथ स्पष्ट फोटो/वीडियो लें।',
            'आधिकारिक चैनल से रिपोर्ट करें: JMC वार्ड कार्यालय या म.प्र. सीएम हेल्पलाइन (181)।'
          ]
        },
        {
          title: '2. जल आपूर्ति बाधा',
          items: [
            'जांचें कि क्या JMC द्वारा राइजिंग-मेन/वाल्व मरम्मत की कोई पूर्व सूचना जारी की गई है।',
            'निजी टैंकर बुलाने से पहले पड़ोसियों से पुष्टि करें कि बाधा पूरे मोहल्ले में है।',
            'आधिकारिक बहाली समय के लिए JMC जल प्रदाय विभाग या हेल्पलाइन 181 पर संपर्क करें।'
          ]
        },
        {
          title: '3. कम जल दबाव',
          items: [
            '2–3 पड़ोसियों से पूछें कि दबाव की कमी पूरी गली में है या केवल आपके कनेक्शन में।',
            'अपने घर के मुख्य वाल्व, जाली और छत की टंकी के फ्लोट वाल्व में रुकावट की जांच करें।',
            'सप्लाई समय नोट करें; अंतिम छोर (tail-end) वाले इलाकों में दबाव पहले घटता है।'
          ]
        },
        {
          title: '4. पानी की बर्बादी व ओवरफ्लो',
          items: [
            'छत की टंकी में फ्लोट स्विच लगाएं और टपकते जोड़ों की तुरंत मरम्मत कराएं।',
            'आंगन या वाहन धोने में खुले पाइप की बजाय बाल्टी का उपयोग करें व RO अपशिष्ट बचाएं।',
            'सार्वजनिक स्टैंडपोस्ट या टूटे नगर निगम वाल्व से पानी बहने की सूचना JMC वार्ड कर्मी को दें।'
          ]
        },
        {
          title: '5. पानी की गुणवत्ता संबंधी चिंता',
          items: [
            'यदि नल का पानी मटमैला दिखे, रंग बदला हो या दुर्गंध आए, तो तुरंत पीना बंद करें।',
            'जांच होने तक पानी को कम से कम 1–3 मिनट उबालें या विश्वसनीय प्यूरीफायर का उपयोग करें।',
            'सीवर व पेयजल लाइन में क्रॉस-कनेक्शन की जांच हेतु तुरंत JMC वार्ड कार्यालय को सूचित करें।'
          ]
        }
      ],
      formTitle: 'डेमो जल समस्या दर्ज करें',
      demoOnlyBadge: 'केवल डेमो (स्थानीय ब्राउज़र)',
      privacyNote:
        'गोपनीयता सूचना: कृपया अपना नाम, मोबाइल नंबर, आधार या घर का पता न डालें। प्रविष्टियां केवल हैकाथॉन प्रदर्शन के लिए आपके ब्राउज़र में रहती हैं।',
      lblCategory: 'समस्या श्रेणी',
      catLeakage: 'पाइपलाइन रिसाव',
      catDisruption: 'जल आपूर्ति बाधा',
      catPressure: 'कम जल दबाव',
      catWastage: 'पानी की बर्बादी / ओवरफ्लो',
      catQuality: 'जल गुणवत्ता / दूषित पानी',
      catDamage: 'वाल्व / ढांचा क्षति की आशंका',
      lblLocality: 'क्षेत्र / इलाका',
      lblDesc: 'संक्षिप्त विवरण',
      descPlaceholder: 'उदा., मुख्य सड़क चौराहे के पास पाइप से पानी बह रहा है...',
      lblLandmark: 'सार्वजनिक लैंडमार्क (वैकल्पिक, निजी पता नहीं)',
      landmarkPlaceholder: 'उदा., बस स्टॉप / बाज़ार चौक के पास',
      submitBtn: 'डेमो रिपोर्ट दर्ज करें',
      confirmMsg: 'डेमो रिपोर्ट {id} आपके ब्राउज़र में सुरक्षित हो गई (JMC को नहीं भेजी गई)।',
      dashTitle: 'प्रदर्शन समस्या डैशबोर्ड',
      resetDemoBtn: 'डेमो डेटा रीसेट करें',
      kpiTotal: 'कुल डेमो लॉग',
      kpiHigh: 'उच्च प्राथमिकता',
      kpiTopCat: 'प्रमुख श्रेणी',
      colId: 'ID',
      colCat: 'श्रेणी',
      colLoc: 'क्षेत्र',
      colPriority: 'प्राथमिकता',
      colStatus: 'स्थिति',
      priorities: { High: 'उच्च', Medium: 'मध्यम', Low: 'कम' },
      statusDemo: 'डेमो लॉग (स्थानीय)'
    },
    about: {
      title: 'एक्वाग्रिड जबलपुर परिचय एवं डेटा पारदर्शिता',
      subtitle:
        'आंकड़े, जोखिम स्कोर, अनुमान और आवंटन कैसे बनाए गए हैं — साथ ही हमारे सत्यापित सार्वजनिक संदर्भ और ईमानदार सीमाएं।',
      openDataBadge: 'सार्वजनिक स्रोत प्रलेखित',
      sourcesTitle: 'सत्यापित एवं ऐतिहासिक डेटा स्रोत रजिस्ट्री',
      colSource: 'स्रोत नाम',
      colDate: 'तिथि / अवधि',
      colCoverage: 'कवरेज क्षेत्र',
      colType: 'डेटा प्रकार',
      colDetails: 'उपयोग किए गए मुख्य आंकड़े',
      cards: [
        {
          title: 'डेटा ईमानदारी कैसे काम करती है',
          items: [
            'हर आंकड़े पर 5 में से एक टैग होता है: सत्यापित वर्तमान, ऐतिहासिक, गणना आधारित, अनुमानित या सिम्युलेटेड।',
            'कोई काल्पनिक लाइव सेंसर, 79-वार्ड Shapefile या भूमिगत पाइपलाइन मार्ग नहीं बनाए गए हैं।',
            'रामनगरा WTP मरम्मत जैसी पिछली घटनाओं को स्पष्ट रूप से ऐतिहासिक संदर्भ के रूप में दिखाया गया है।'
          ]
        },
        {
          title: 'मॉडल और सिम्युलेटर कैसे काम करते हैं',
          items: [
            'जोखिम सूचकांक पारदर्शी भारित योग (35% स्रोत + 25% भूजल + 20% घनत्व + 20% विश्वसनीयता) का उपयोग करता है।',
            'भविष्य अनुमान 178 MLD WTP क्षमता, NRW रिसाव %, जनसंख्या वृद्धि व मौसमी गुणक पर आधारित हैं।',
            'फेयरशेयर में कठोर नियम है: कुल आवंटित पानी कभी भी उपलब्ध आपूर्ति से अधिक नहीं हो सकता।'
          ]
        },
        {
          title: 'जबलपुर डेटा की ज्ञात सीमाएं',
          items: [
            '2011 के बाद की आधिकारिक जनगणना या वार्ड-स्तरीय मीटर खपत लॉग सार्वजनिक नहीं हैं।',
            'सभी नगर निगम ओवरहेड टैंकों (OHT) के GPS निर्देशांक व क्षमताएं खुले रूप में प्रकाशित नहीं हैं।',
            'एक्वाअसिस्ट सत्यापित वेबसाइट डेटा पर स्थानीय रूप से चलता है (फ्रंटएंड में कोई API कुंजी नहीं)।'
          ]
        }
      ]
    },
    footer: {
      sources:
        'प्रमुख संदर्भ स्रोत: भारत की जनगणना (2011), UN-Habitat Water for Asian Cities (जबलपुर WDM), JMC / AMRUT / MPUDC रिपोर्ट, केंद्रीय भूमि जल बोर्ड (CGWB), IMD सामान्य वर्षा आंकड़े और OpenStreetMap।',
      disclaimer:
        'एक्वाग्रिड एक स्वतंत्र सूचनात्मक एवं सिम्युलेशन मंच है। इसके अनुमान व भविष्यवाणियां आधिकारिक सरकारी घोषणा या लाइव जल स्थिति की गारंटी नहीं हैं।'
    }
  }
};
