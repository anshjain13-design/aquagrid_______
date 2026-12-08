/**
 * AquaGrid Jabalpur — Verified, Historical, Calculated, Estimated & Simulated Data Store
 * Every data item records: source, date, unit, geographical coverage, and dataType.
 *
 * Data Types:
 * - 'verified'   : Official published records / verified coordinates
 * - 'historical' : Older published baseline studies (e.g., Census 2011, UN-Habitat WAC)
 * - 'calculated' : Derived mathematically from verified/historical inputs
 * - 'estimated'  : Reasonable engineering/demographic estimate where current counts lack
 * - 'simulated'  : Interactive model or demonstration output (never a live measurement)
 */

window.AQUAGRID_DATA = {
  cityCenter: [23.1686, 79.9339],

  homeKpis: [
    {
      id: 'census-pop',
      value: '10.56 Lakh',
      valueHi: '10.56 लाख',
      rawNumeric: 1055525,
      unitEn: 'residents (JMC Proper)',
      unitHi: 'निवासी (नगर निगम सीमा)',
      labelEn: 'Municipal Population (2011 Census)',
      labelHi: 'नगर निगम जनसंख्या (2011 जनगणना)',
      source: 'Census of India',
      date: '2011',
      coverageEn: 'Jabalpur Municipal Corporation (79 wards, ~263.49 sq. km)',
      coverageHi: 'जबलपुर नगर निगम (79 वार्ड, ~263.49 वर्ग किमी)',
      dataType: 'historical',
      explainEn: 'Official baseline count; Urban Agglomeration was 10.82 lakh. Current population is estimated higher.',
      explainHi: 'आधिकारिक आधार जनगणना; शहरी संकुल 10.82 लाख था। वर्तमान जनसंख्या अनुमानित रूप से अधिक है।'
    },
    {
      id: 'wtp-capacity',
      value: '178 MLD',
      valueHi: '178 MLD',
      rawNumeric: 178,
      unitEn: 'Million Litres/Day (3 major WTPs)',
      unitHi: 'मिलियन लीटर/दिन (3 प्रमुख संयंत्र)',
      labelEn: 'Documented WTP Installed Capacity',
      labelHi: 'प्रमुख जल शोधन संयंत्रों की कुल क्षमता',
      source: 'JMC / UN-Habitat / AMRUT Reports',
      date: 'Baseline 2008–2023',
      coverageEn: 'Lalpur (97) + Ranjhi (54) + Bhongadwar (27) WTPs',
      coverageHi: 'लालपुर (97) + रांझी (54) + भोंगाद्वार (27) संयंत्र',
      dataType: 'calculated',
      explainEn: 'Installed capacity is higher than actual historical utilization (~130 MLD surface) due to raw-water & loss limits.',
      explainHi: 'कच्चे पानी की सीमाओं व रिसाव के कारण वास्तविक उत्पादन (~130 MLD) स्थापित क्षमता से कम रहा है।'
    },
    {
      id: 'historical-supply',
      value: '~150 MLD',
      valueHi: '~150 MLD',
      rawNumeric: 150,
      unitEn: '130 MLD surface + 20 MLD groundwater',
      unitHi: '130 MLD सतही + 20 MLD भूजल',
      labelEn: 'Historical Municipal Supply Baseline',
      labelHi: 'ऐतिहासिक नगर निगम जल आपूर्ति आधार',
      source: 'UN-Habitat Water for Asian Cities (WDM)',
      date: '2006–2010 Report',
      coverageEn: 'Jabalpur Municipal Area',
      coverageHi: 'जबलपुर नगर निगम क्षेत्र',
      dataType: 'historical',
      explainEn: 'Typical historical supply lasted 2–3 hours/day, with 33%–60% Non-Revenue Water across MP project cities.',
      explainHi: 'ऐतिहासिक रूप से आपूर्ति दिन में 2–3 घंटे होती थी और म.प्र. शहरों में 33%–60% जल हानि (NRW) दर्ज हुई।'
    },
    {
      id: 'gw-status',
      value: 'Safe (51–56%)',
      valueHi: 'सुरक्षित (51–56%)',
      rawNumeric: 53.5,
      unitEn: 'Stage of groundwater extraction',
      unitHi: 'भूजल दोहन स्तर',
      labelEn: 'District Groundwater Category',
      labelHi: 'जिला भूजल स्थिति श्रेणी',
      source: 'Central Ground Water Board (CGWB)',
      date: 'Dynamic GW Assessment',
      coverageEn: 'Jabalpur District (~5,211 sq. km)',
      coverageHi: 'जबलपुर जिला (~5,211 वर्ग किमी)',
      dataType: 'verified',
      explainEn: 'District-wide extraction is below the 70% threshold, though upland hard-rock pockets can still dip in summer.',
      explainHi: 'पूरे जिले का दोहन 70% सीमा से नीचे है, हालांकि कठोर चट्टानी क्षेत्रों में गर्मियों में कमी आ सकती है।'
    },
    {
      id: 'est-demand',
      value: '~190 MLD',
      valueHi: '~190 MLD',
      rawNumeric: 190,
      unitEn: 'All sectors (2026 illustrative)',
      unitHi: 'सभी क्षेत्र (2026 अनुमानित)',
      labelEn: 'Estimated Daily Urban Demand',
      labelHi: 'अनुमानित दैनिक शहरी जल मांग',
      source: 'Calculated (Census + CPHEEO 135 LPCD)',
      date: '2026 Estimate',
      coverageEn: 'Residential, Public, Commercial & Industrial',
      coverageHi: 'आवासीय, जन-सेवा, व्यावसायिक व औद्योगिक',
      dataType: 'estimated',
      explainEn: 'Combines ~135 MLD residential baseline with public, commercial, and industrial needs; actual metered demand is not published.',
      explainHi: 'इसमें ~135 MLD घरेलू मांग व अन्य क्षेत्र शामिल हैं; वास्तविक मीटर खपत प्रकाशित नहीं है।'
    },
    {
      id: 'annual-rainfall',
      value: '1,331 mm',
      valueHi: '1,331 मिमी',
      rawNumeric: 1331.1,
      unitEn: 'Normal annual rainfall (~91% Jun–Sep)',
      unitHi: 'सामान्य वार्षिक वर्षा (~91% जून–सितंबर)',
      labelEn: 'Jabalpur Normal Annual Rainfall',
      labelHi: 'जबलपुर सामान्य वार्षिक वर्षा',
      source: 'IMD / Agri-Climatic Normals',
      date: 'Long-Term Normal',
      coverageEn: 'Jabalpur Region (~62 rainy days/yr)',
      coverageHi: 'जबलपुर क्षेत्र (~62 वर्षा दिवस/वर्ष)',
      dataType: 'verified',
      explainEn: 'Strong monsoon rain gives Jabalpur high rooftop rainwater harvesting potential if stored before dry summer months.',
      explainHi: 'अच्छी मानसूनी बारिश के कारण गर्मियों से पहले छत पर वर्षा जल संचयन की भारी संभावना है।'
    }
  ],

  statsCards: [
    {
      id: 'bargi-storage',
      value: '3,180 MCM',
      valueHi: '3,180 MCM',
      unitEn: 'Live capacity (Gross: 3,920 MCM)',
      unitHi: 'जीवंत क्षमता (कुल: 3,920 MCM)',
      labelEn: 'Bargi Dam Reservoir Storage',
      labelHi: 'बरगी बांध जलाशय भंडारण',
      source: 'Narmada Valley / Public Dam Records',
      date: 'Static Design Capacity',
      coverageEn: 'Narmada Basin (upstream of Jabalpur)',
      coverageHi: 'नर्मदा बेसिन (जबलपुर के ऊपर)',
      dataType: 'verified',
      explainEn: 'Bargi Dam provides reliable year-round raw water to the Narmada river intake serving Lalpur WTP.',
      explainHi: 'बरगी बांध लालपुर जल शोधन संयंत्र के लिए नर्मदा नदी में वर्ष भर कच्चे पानी का मुख्य सहारा है।'
    },
    {
      id: 'est-pop-2026',
      value: '~13.3 Lakh',
      valueHi: '~13.3 लाख',
      unitEn: 'Illustrative 2026 urban projection',
      unitHi: 'अनुमानित 2026 शहरी जनसंख्या',
      labelEn: 'Estimated Current City Population',
      labelHi: 'अनुमानित वर्तमान शहर जनसंख्या',
      source: 'Calculated from Census 2011 base',
      date: '2026 Estimate',
      coverageEn: 'JMC Urban Area (projected; no post-2011 Census)',
      coverageHi: 'जबलपुर शहरी क्षेत्र (2011 के बाद जनगणना नहीं हुई)',
      dataType: 'estimated',
      explainEn: 'Assumes ~1.55% annual growth over 15 years from 10.56 lakh; used only to illustrate demand scaling.',
      explainHi: '10.56 लाख आधार पर ~1.55% वार्षिक वृद्धि मानकर निकाला गया; केवल मांग के आकलन हेतु उपयोग।'
    },
    {
      id: 'cpheeo-norm',
      value: '135 LPCD',
      valueHi: '135 LPCD',
      unitEn: 'Litres per person per day benchmark',
      unitHi: 'लीटर प्रति व्यक्ति प्रति दिन मानक',
      labelEn: 'National Urban Supply Benchmark',
      labelHi: 'राष्ट्रीय शहरी जल आपूर्ति मानक',
      source: 'CPHEEO (Ministry of Housing & Urban Affairs)',
      date: 'Standard Norm',
      coverageEn: 'Indian Cities with Piped Sewerage',
      coverageHi: 'सीवरेज युक्त भारतीय शहर',
      dataType: 'verified',
      explainEn: 'For ~13.3 lakh residents, 135 LPCD equals ~180 MLD of household demand alone (excluding losses).',
      explainHi: '~13.3 लाख लोगों के लिए 135 LPCD का अर्थ है केवल घरेलू मांग ही ~180 MLD (रिसाव अलग से)।'
    },
    {
      id: 'stp-capacity',
      value: '66 MLD',
      valueHi: '66 MLD',
      unitEn: 'Lalpur (34 MLD) + Kathonda (32 MLD)',
      unitHi: 'लालपुर (34 MLD) + कठौंदा (32 MLD)',
      labelEn: 'Documented STP Wastewater Capacity',
      labelHi: 'प्रमुख सीवेज शोधन (STP) क्षमता',
      source: 'AMRUT / JMC Project Reports',
      date: 'Recent AMRUT Phase',
      coverageEn: 'Lalpur & Kathonda STP Facilities',
      coverageHi: 'लालपुर एवं कठौंदा एसटीपी संयंत्र',
      dataType: 'verified',
      explainEn: 'Treating wastewater protects the Narmada & Pariyat ecosystems and supports non-potable water reuse.',
      explainHi: 'गंदे पानी के शोधन से नर्मदा व परियट नदी स्वच्छ रहती है और पुनः उपयोग संभव होता है।'
    }
  ],

  // Detailed chart datasets
  wtpBreakdown: [
    {
      nameEn: 'Lalpur WTP (Phase I & II)',
      nameHi: 'लालपुर संयंत्र (चरण I व II)',
      installedMld: 97,
      historicalUtilizedMld: 80,
      sourceEn: 'Narmada River (Bargi network)',
      sourceHi: 'नर्मदा नदी (बरगी तंत्र)'
    },
    {
      nameEn: 'Ranjhi WTP',
      nameHi: 'रांझी संयंत्र',
      installedMld: 54,
      historicalUtilizedMld: 27,
      sourceEn: 'Pariyat Dam & Phagua Nallah',
      sourceHi: 'परियट बांध व फगुआ नाला'
    },
    {
      nameEn: 'Bhongadwar WTP',
      nameHi: 'भोंगाद्वार संयंत्र',
      installedMld: 27,
      historicalUtilizedMld: 23,
      sourceEn: 'Khandari Dam & Gaur River',
      sourceHi: 'खंदारी बांध व गौर नदी'
    }
  ],

  // Illustrative citywide demand breakdown (MLD) — Calculated/Estimated
  sectorDemandBaseline: [
    { id: 'public', nameEn: 'Public Services & Hospitals', nameHi: 'जन-सेवाएं व अस्पताल', demandMld: 15 },
    { id: 'residential', nameEn: 'Residential Households', nameHi: 'आवासीय (घरेलू)', demandMld: 135 },
    { id: 'commercial', nameEn: 'Commercial & Markets', nameHi: 'व्यावसायिक व बाज़ार', demandMld: 22 },
    { id: 'industrial', nameEn: 'Industrial Units', nameHi: 'औद्योगिक इकाइयाँ', demandMld: 18 }
  ],

  // CGWB District Groundwater Metrics (Range midpoint shown with exact range in explanation)
  groundwaterMetrics: {
    rechargeRangeHaM: '61,273 – 64,498',
    extractableRangeHaM: '59,613 – 61,296',
    extractionRangeHaM: '31,449 – 34,077',
    stageRangePct: '51.3% – 55.6%',
    chartValuesHaM: {
      recharge: 62885,
      extractable: 60455,
      extraction: 32763
    }
  },

  // Historical Census & Estimated Demand Trend
  populationTrend: [
    { year: '2011 (Census)', yearHi: '2011 (जनगणना)', popLakhs: 10.56, estGrossNeedMld: 143, type: 'historical' },
    { year: '2016 (Est.)', yearHi: '2016 (अनुमान)', popLakhs: 11.40, estGrossNeedMld: 154, type: 'estimated' },
    { year: '2021 (Est.)', yearHi: '2021 (अनुमान)', popLakhs: 12.31, estGrossNeedMld: 166, type: 'estimated' },
    { year: '2026 (Est.)', yearHi: '2026 (अनुमान)', popLakhs: 13.30, estGrossNeedMld: 180, type: 'estimated' },
    { year: '2031 (Proj.)', yearHi: '2031 (प्रक्षेपण)', popLakhs: 14.36, estGrossNeedMld: 194, type: 'simulated' }
  ],

  // Verified Infrastructure Points for Map
  infrastructure: [
    {
      id: 'bargi-dam',
      category: 'source',
      nameEn: 'Bargi Dam (Rani Avantibai Lodhi Sagar)',
      nameHi: 'बरगी बांध (रानी अवंतिबाई लोधी सागर)',
      coords: [22.9392, 79.9210],
      capacityEn: '3,920 MCM Gross / 3,180 MCM Live Storage',
      capacityHi: '3,920 MCM कुल / 3,180 MCM जीवंत भंडारण',
      source: 'Public Dam Records / Mapcarta / Wikipedia',
      date: 'Verified Coordinates',
      dataType: 'verified',
      notesEn: 'Major Narmada reservoir ~35 km south of city; sustains Narmada raw-water reliability.',
      notesHi: 'शहर से ~35 किमी दक्षिण में नर्मदा का प्रमुख बांध; वर्ष भर कच्चे पानी का आधार।'
    },
    {
      id: 'khandari-dam',
      category: 'source',
      nameEn: 'Khandari Dam (Dumna Catchment)',
      nameHi: 'खंदारी बांध (डुमना जलग्रहण)',
      coords: [23.1670, 79.9500],
      capacityEn: 'Feeds Bhongadwar 27 MLD WTP (with Gaur River)',
      capacityHi: 'भोंगाद्वार 27 MLD संयंत्र का स्रोत (गौर नदी सहित)',
      source: 'ResearchGate / JMC Reports',
      date: 'Approximate Catchment Coord.',
      dataType: 'historical',
      notesEn: 'Historic eastern reservoir inside Dumna Nature Reserve; yield depends on monsoon runoff.',
      notesHi: 'डुमना नेचर रिजर्व के भीतर ऐतिहासिक जलाशय; जल स्तर मानसून पर निर्भर।'
    },
    {
      id: 'pariyat-dam',
      category: 'source',
      nameEn: 'Pariyat Dam',
      nameHi: 'परियट बांध',
      coords: [23.2325, 80.1234],
      capacityEn: 'Feeds Ranjhi 54 MLD WTP (with Phagua Nallah)',
      capacityHi: 'रांझी 54 MLD संयंत्र का स्रोत (फगुआ नाला सहित)',
      source: 'JMC / Maptons / UN-Habitat',
      date: 'Verified Coordinates',
      dataType: 'verified',
      notesEn: 'Rain-fed northeastern reservoir; low monsoon years can sharply drop summer storage.',
      notesHi: 'वर्षा-आधारित उत्तर-पूर्वी जलाशय; कम बारिश वाले वर्षों में गर्मियों में स्तर घट सकता है।'
    },
    {
      id: 'lalpur-wtp',
      category: 'wtp',
      nameEn: 'Lalpur Water Treatment Plant',
      nameHi: 'लालपुर जल शोधन संयंत्र',
      coords: [23.1111, 79.9136],
      capacityEn: '97 MLD Installed (Phase I: 42 + Phase II: 55 MLD)',
      capacityHi: '97 MLD स्थापित क्षमता (चरण I: 42 + II: 55 MLD)',
      source: 'UN-Habitat / Wikimapia / JMC',
      date: 'Verified Location',
      dataType: 'verified',
      notesEn: 'Draws raw water from Narmada River intake; primary backbone of city water supply.',
      notesHi: 'नर्मदा नदी से कच्चा पानी लेता है; शहर की पेयजल आपूर्ति की मुख्य रीढ़।'
    },
    {
      id: 'bhongadwar-wtp',
      category: 'wtp',
      nameEn: 'Bhongadwar Water Filtration Plant',
      nameHi: 'भोंगाद्वार जल शोधन संयंत्र',
      coords: [23.1342, 79.9825],
      capacityEn: '27 MLD Installed Capacity',
      capacityHi: '27 MLD स्थापित क्षमता',
      source: 'JMC / Wikimapia',
      date: 'Verified Location',
      dataType: 'verified',
      notesEn: 'Treats water from Khandari Dam & Gaur River for older and inner city zones.',
      notesHi: 'खंदारी बांध व गौर नदी के पानी को शुद्ध कर पुराने व भीतरी क्षेत्रों में भेजता है।'
    },
    {
      id: 'ranjhi-wtp',
      category: 'wtp',
      nameEn: 'Ranjhi Water Treatment Plant',
      nameHi: 'रांझी जल शोधन संयंत्र',
      coords: [23.1967, 80.0000],
      capacityEn: '54 MLD Installed (~27 MLD historical utilized)',
      capacityHi: '54 MLD स्थापित (~27 MLD ऐतिहासिक उपयोग)',
      source: 'UN-Habitat / JMC / Location Ref.',
      date: 'Approximate Location',
      dataType: 'historical',
      notesEn: 'Connected to Pariyat-Fagua system; serves northern & Ranjhi wards.',
      notesHi: 'परियट-फगुआ प्रणाली से जुड़ा; उत्तरी व रांझी क्षेत्रों को आपूर्ति करता है।'
    }
  ],

  // Locality Zones (Verified Landmark Coordinates + Modelled Risk Inputs)
  // Note: Circles represent approximate locality radius (NOT official JMC ward boundaries).
  localityZones: [
    {
      id: 'ranjhi-zone',
      zoneType: 'residential',
      nameEn: 'Ranjhi / Gokulpur Belt',
      nameHi: 'रांझी / गोकुलपुर क्षेत्र',
      coords: [23.1967, 80.0000],
      radiusMeters: 1500,
      source: 'JMC / UN-Habitat Context',
      coveragePct: 55,
      // Transparent risk sub-scores (0-100 each)
      factors: { sourceVuln: 82, aquiferStress: 68, demandDensity: 75, reliabilityGap: 78 },
      reasonEn: 'Relies heavily on rain-fed Pariyat reservoir (summer drawdown documented) + large residential population.',
      reasonHi: 'वर्षा-आधारित परियट बांध पर निर्भरता (गर्मियों में कमी का इतिहास) और घनी आवासीय आबादी।',
      uncertaintyEn: 'No live ward pressure data; based on Pariyat vulnerability & historical utilization gap (54 vs ~27 MLD).',
      uncertaintyHi: 'वार्ड दबाव के लाइव डेटा नहीं; परियट संवेदनशीलता व ऐतिहासिक उपयोग अंतर पर आधारित।'
    },
    {
      id: 'adhartal-zone',
      zoneType: 'residential',
      nameEn: 'Adhartal',
      nameHi: 'अधारताल',
      coords: [23.2000, 79.9500],
      radiusMeters: 1400,
      source: 'Wikipedia / OSM Locality Coord.',
      coveragePct: 50,
      factors: { sourceVuln: 62, aquiferStress: 60, demandDensity: 78, reliabilityGap: 66 },
      reasonEn: 'Rapidly growing northern residential corridor with higher borewell reliance in outer pockets.',
      reasonHi: 'तेज़ी से बढ़ता उत्तरी आवासीय क्षेत्र जहाँ बाहरी हिस्सों में बोरवेल पर निर्भरता अधिक है।',
      uncertaintyEn: 'Ward-level OHT supply hours unavailable; groundwater depth estimated from district geology.',
      uncertaintyHi: 'वार्ड-स्तरीय टंकी आपूर्ति घंटे उपलब्ध नहीं; भूजल अनुमान जिला भूविज्ञान पर आधारित।'
    },
    {
      id: 'richhai-zone',
      zoneType: 'industrial',
      nameEn: 'Richhai Industrial Area',
      nameHi: 'रिछाई औद्योगिक क्षेत्र',
      coords: [23.2203, 79.9767],
      radiusMeters: 1300,
      source: 'Wikimapia / VFJ Belt Coord.',
      coveragePct: 45,
      factors: { sourceVuln: 70, aquiferStress: 72, demandDensity: 65, reliabilityGap: 68 },
      reasonEn: 'Industrial cluster with concentrated daytime process demand and hard-rock/mixed aquifer boundaries.',
      reasonHi: 'औद्योगिक क्षेत्र जहाँ दिन में प्रक्रियात्मक मांग अधिक व मिश्रित चट्टानी भूजल सीमा है।',
      uncertaintyEn: 'Private industrial borewell extraction meters are not publicly reported.',
      uncertaintyHi: 'निजी औद्योगिक बोरवेल दोहन के मीटर डेटा सार्वजनिक रूप से उपलब्ध नहीं हैं।'
    },
    {
      id: 'civic-centre-zone',
      zoneType: 'commercial',
      nameEn: 'Civic Centre (Marhatal)',
      nameHi: 'सिविक सेंटर (मढ़ाताल)',
      coords: [23.16615, 79.93631],
      radiusMeters: 950,
      source: 'VVGNLI / Local GIS Ref.',
      coveragePct: 60,
      factors: { sourceVuln: 45, aquiferStress: 52, demandDensity: 84, reliabilityGap: 50 },
      reasonEn: 'Dense daytime commercial footfall raises peak demand, though central piped access is stronger.',
      reasonHi: 'दिन के समय भारी व्यावसायिक आवाजाही से मांग अधिक, हालांकि केंद्रीय पाइप नेटवर्क बेहतर है।',
      uncertaintyEn: 'Commercial vs. residential meter split is incomplete due to historical flat-rate billing.',
      uncertaintyHi: 'ऐतिहासिक फ्लैट-रेट बिलिंग के कारण व्यावसायिक बनाम घरेलू खपत विभाजन अधूरा है।'
    },
    {
      id: 'sadar-zone',
      zoneType: 'commercial',
      nameEn: 'Sadar Bazaar (Cantt)',
      nameHi: 'सदर बाज़ार (कैंट)',
      coords: [23.1536, 79.9458],
      radiusMeters: 950,
      source: 'Geoview / Mindat Coord.',
      coveragePct: 55,
      factors: { sourceVuln: 42, aquiferStress: 50, demandDensity: 64, reliabilityGap: 45 },
      reasonEn: 'Mixed market and cantonment zone with moderate density and proximity to Bhongadwar/central supply.',
      reasonHi: 'मिश्रित बाज़ार व छावनी क्षेत्र; मध्यम घनत्व और भोंगाद्वार/केंद्रीय आपूर्ति के निकट।',
      uncertaintyEn: 'Cantonment Board internal supply schedules are separate from JMC reports.',
      uncertaintyHi: 'कैंटोनमेंट बोर्ड की आंतरिक आपूर्ति समय-सारिणी नगर निगम रिपोर्ट से अलग होती है।'
    },
    {
      id: 'vijay-nagar-zone',
      zoneType: 'residential',
      nameEn: 'Vijay Nagar',
      nameHi: 'विजय नगर',
      coords: [23.1879, 79.9024],
      radiusMeters: 1300,
      source: 'Housing / Locality Coord.',
      coveragePct: 55,
      factors: { sourceVuln: 40, aquiferStress: 48, demandDensity: 70, reliabilityGap: 48 },
      reasonEn: 'Planned western residential neighborhood fed primarily via Narmada/Lalpur corridor; moderate growth stress.',
      reasonHi: 'पश्चिमी नियोजित आवासीय क्षेत्र जो मुख्यतः नर्मदा/लालपुर तंत्र से जुड़ा; मध्यम वृद्धि दबाव।',
      uncertaintyEn: 'Private apartment tanker usage during summer peaks is not systematically logged.',
      uncertaintyHi: 'गर्मियों में निजी अपार्टमेंट टैंकर उपयोग का आधिकारिक लॉग उपलब्ध नहीं है।'
    },
    {
      id: 'civil-lines-zone',
      zoneType: 'residential',
      nameEn: 'Civil Lines',
      nameHi: 'सिविल लाइंस',
      coords: [23.1688, 79.9318],
      radiusMeters: 1100,
      source: 'Geocords / Locality Coord.',
      coveragePct: 65,
      factors: { sourceVuln: 30, aquiferStress: 38, demandDensity: 45, reliabilityGap: 35 },
      reasonEn: 'Lower housing density, greener open cover for recharge, and central Narmada-linked network access.',
      reasonHi: 'कम आवासीय घनत्व, हरित क्षेत्र से बेहतर भूजल पुनर्भरण व केंद्रीय नेटवर्क उपलब्धता।',
      uncertaintyEn: 'Older pipeline segments can still experience localized leakage or maintenance shutoffs.',
      uncertaintyHi: 'पुरानी पाइपलाइन के कुछ हिस्सों में स्थानीय रिसाव या रखरखाव कटौती संभव है।'
    },
    {
      id: 'nscb-medical-zone',
      zoneType: 'public',
      nameEn: 'NSCB Medical College (Garha)',
      nameHi: 'नेताजी सुभाष चंद्र बोस मेडिकल कॉलेज (गढ़ा)',
      coords: [23.1501, 79.8808],
      radiusMeters: 1000,
      source: 'Wikipedia Verified Coord.',
      coveragePct: 60,
      factors: { sourceVuln: 34, aquiferStress: 45, demandDensity: 68, reliabilityGap: 42 },
      reasonEn: 'Critical public-service hospital campus; near Narmada alluvial corridor, high criticality if pressure drops.',
      reasonHi: 'महत्वपूर्ण सार्वजनिक अस्पताल परिसर; नर्मदा जलोढ़ क्षेत्र के पास, दबाव कम होने पर उच्च संवेदनशीलता।',
      uncertaintyEn: 'Internal hospital backup storage capacity is not publicly listed.',
      uncertaintyHi: 'अस्पताल परिसर की आंतरिक बैकअप टंकी क्षमता सार्वजनिक रूप से दर्ज नहीं है।'
    },
    {
      id: 'jbp-junction-zone',
      zoneType: 'public',
      nameEn: 'Jabalpur Junction & Civic Hub',
      nameHi: 'जबलपुर जंक्शन एवं जन-सेवा केंद्र',
      coords: [23.1647, 79.9511],
      radiusMeters: 900,
      source: 'Wikipedia Verified Coord.',
      coveragePct: 65,
      factors: { sourceVuln: 32, aquiferStress: 42, demandDensity: 72, reliabilityGap: 38 },
      reasonEn: 'Major transit hub with continuous passenger water demand; central core distribution priority.',
      reasonHi: 'प्रमुख रेलवे ट्रांजिट केंद्र जहाँ यात्रियों की निरंतर जल मांग रहती है; केंद्रीय आपूर्ति प्राथमिकता।',
      uncertaintyEn: 'Indian Railways maintains partial independent water arrangements alongside municipal supply.',
      uncertaintyHi: 'भारतीय रेलवे नगर निगम आपूर्ति के साथ कुछ स्वतंत्र जल व्यवस्था भी संचालित करता है।'
    }
  ],

  // Locality demand & priority inputs for FairShare & Tanker Simulator (Estimated/Simulated)
  localityAllocationInputs: [
    { id: 'ranjhi-zone', nameEn: 'Ranjhi / Gokulpur Belt', nameHi: 'रांझी / गोकुलपुर क्षेत्र', estDemandMld: 26, priorityWeight: 1.35, essentialNoteEn: 'High population + rain-fed Pariyat vulnerability', essentialNoteHi: 'अधिक आबादी + परियट बांध निर्भरता' },
    { id: 'adhartal-zone', nameEn: 'Adhartal', nameHi: 'अधारताल', estDemandMld: 24, priorityWeight: 1.25, essentialNoteEn: 'Growing northern corridor + borewell stress', essentialNoteHi: 'बढ़ता उत्तरी आवासीय क्षेत्र' },
    { id: 'nscb-medical-zone', nameEn: 'NSCB Medical College (Garha)', nameHi: 'नेताजी सुभाष चंद्र बोस मेडिकल कॉलेज (गढ़ा)', estDemandMld: 12, priorityWeight: 1.60, essentialNoteEn: 'Critical tertiary hospital & patient services', essentialNoteHi: 'अत्यावश्यक अस्पताल व स्वास्थ्य सेवाएं' },
    { id: 'vijay-nagar-zone', nameEn: 'Vijay Nagar', nameHi: 'विजय नगर', estDemandMld: 20, priorityWeight: 1.10, essentialNoteEn: 'Dense planned residential apartments', essentialNoteHi: 'घना नियोजित आवासीय क्षेत्र' },
    { id: 'civic-centre-zone', nameEn: 'Civic Centre (Marhatal)', nameHi: 'सिविक सेंटर (मढ़ाताल)', estDemandMld: 16, priorityWeight: 0.90, essentialNoteEn: 'Daytime commercial & office hub', essentialNoteHi: 'व्यावसायिक व कार्यालय केंद्र' },
    { id: 'richhai-zone', nameEn: 'Richhai Industrial Area', nameHi: 'रिछाई औद्योगिक क्षेत्र', estDemandMld: 18, priorityWeight: 0.80, essentialNoteEn: 'Industrial units (non-drinking priority lower)', essentialNoteHi: 'औद्योगिक इकाइयाँ (पेयजल प्राथमिकता कम)' }
  ],

  // Verified IMD / Crop Weather Outlook Normal Monthly Rainfall for Jabalpur (mm)
  monthlyRainfallMm: [
    { monthEn: 'Jan', monthHi: 'जन', mm: 17.7 },
    { monthEn: 'Feb', monthHi: 'फर', mm: 24.8 },
    { monthEn: 'Mar', monthHi: 'मार्च', mm: 14.4 },
    { monthEn: 'Apr', monthHi: 'अप्रैल', mm: 4.8 },
    { monthEn: 'May', monthHi: 'मई', mm: 10.9 },
    { monthEn: 'Jun', monthHi: 'जून', mm: 187.7 },
    { monthEn: 'Jul', monthHi: 'जुला', mm: 376.0 },
    { monthEn: 'Aug', monthHi: 'अग', mm: 432.1 },
    { monthEn: 'Sep', monthHi: 'सित', mm: 186.0 },
    { monthEn: 'Oct', monthHi: 'अक्टू', mm: 48.3 },
    { monthEn: 'Nov', monthHi: 'नवं', mm: 12.9 },
    { monthEn: 'Dec', monthHi: 'दिस', mm: 15.4 }
  ],
  annualNormalRainfallMm: 1331.1,

  // Seeded demonstration citizen reports (clearly labelled DEMO ONLY)
  demoReportsSeed: [
    {
      id: 'DEMO-101',
      category: 'leakage',
      locality: 'Ranjhi / Gokulpur Belt',
      description: 'Sample Demo: Continuous water seepage noticed near roadside main valve.',
      landmark: 'Near Ranjhi Main Market Chowk (Demo)',
      priority: 'High',
      status: 'Demo Logged',
      createdAt: 'Demo Seed'
    },
    {
      id: 'DEMO-102',
      category: 'low_pressure',
      locality: 'Adhartal',
      description: 'Sample Demo: Reduced morning tap pressure on upper floors.',
      landmark: 'Adhartal Sector Street (Demo)',
      priority: 'Medium',
      status: 'Demo Logged',
      createdAt: 'Demo Seed'
    },
    {
      id: 'DEMO-103',
      category: 'wastage',
      locality: 'Vijay Nagar',
      description: 'Sample Demo: Rooftop overhead tank overflowing during morning supply.',
      landmark: 'Vijay Nagar Block Park (Demo)',
      priority: 'Low',
      status: 'Demo Logged',
      createdAt: 'Demo Seed'
    }
  ],

  // Transparent Data Sources Registry for About & Sources section
  dataSourcesRegistry: [
    {
      nameEn: 'Census of India — Jabalpur Municipal Corporation',
      nameHi: 'भारत की जनगणना — जबलपुर नगर निगम',
      date: '2011',
      coverageEn: 'JMC Proper (79 wards, ~263.49 sq. km)',
      coverageHi: 'जबलपुर नगर निगम (79 वार्ड, ~263.49 वर्ग किमी)',
      dataType: 'historical',
      detailsEn: '1,055,525 JMC population; 1,081,677 Urban Agglomeration.',
      detailsHi: '10,55,525 नगर निगम जनसंख्या; 10,81,677 शहरी संकुल।',
      url: 'https://censusindia.gov.in/'
    },
    {
      nameEn: 'UN-Habitat — Water for Asian Cities (Jabalpur WDM)',
      nameHi: 'UN-Habitat — वाटर फॉर एशियन सिटीज़ (जबलपुर WDM)',
      date: '2006–2010',
      coverageEn: 'Jabalpur Municipal Area & MP Project Cities',
      coverageHi: 'जबलपुर नगर निगम क्षेत्र व म.प्र. शहर',
      dataType: 'historical',
      detailsEn: 'Documented ~130 MLD surface + ~20 MLD groundwater supply, 2–3 hrs/day supply, 33%–60% NRW.',
      detailsHi: '~130 MLD सतही + ~20 MLD भूजल, 2–3 घंटे/दिन आपूर्ति, 33%–60% NRW हानि।',
      url: 'https://unhabitat.org/'
    },
    {
      nameEn: 'Central Ground Water Board (CGWB) — Dynamic GW Assessment',
      nameHi: 'केंद्रीय भूमि जल बोर्ड (CGWB) — भूजल मूल्यांकन',
      date: 'District Assessment',
      coverageEn: 'Jabalpur District (~5,211 sq. km)',
      coverageHi: 'जबलपुर जिला (~5,211 वर्ग किमी)',
      dataType: 'verified',
      detailsEn: 'Safe category (51.3%–55.6% extraction); recharge 61,273–64,498 ha.m; extraction 31,449–34,077 ha.m.',
      detailsHi: 'सुरक्षित श्रेणी (51.3%–55.6% दोहन); पुनर्भरण 61,273–64,498 ha.m।',
      url: 'https://cgwb.gov.in/'
    },
    {
      nameEn: 'JMC / AMRUT / MPUDC Public Infrastructure Reports',
      nameHi: 'JMC / AMRUT / MPUDC सार्वजनिक बुनियादी ढांचा रिपोर्ट',
      date: '2015–2024',
      coverageEn: 'Lalpur, Ranjhi, Bhongadwar WTPs & Kathonda/Lalpur STPs',
      coverageHi: 'लालपुर, रांझी, भोंगाद्वार WTP व कठौंदा/लालपुर STP',
      dataType: 'verified',
      detailsEn: 'WTP capacities (97 + 54 + 27 = 178 MLD), STP capacities (66 MLD), AMRUT 2.0 OHT/intake plans.',
      detailsHi: 'WTP क्षमता (178 MLD), STP क्षमता (66 MLD), AMRUT 2.0 सुधार कार्य।',
      url: 'https://mohua.gov.in/'
    },
    {
      nameEn: 'India Meteorological Department (IMD) / Agri-Climatic Normals',
      nameHi: 'भारतीय मौसम विज्ञान विभाग (IMD) — सामान्य वर्षा आंकड़े',
      date: 'Long-Term Normal',
      coverageEn: 'Jabalpur Observatory Region',
      coverageHi: 'जबलपुर क्षेत्र',
      dataType: 'verified',
      detailsEn: 'Normal annual rainfall 1,331.1 mm (~91% in June–September monsoon, peak August 432.1 mm).',
      detailsHi: 'सामान्य वार्षिक वर्षा 1,331.1 मिमी (~91% जून–सितंबर में, अगस्त 432.1 मिमी)।',
      url: 'https://mausam.imd.gov.in/'
    },
    {
      nameEn: 'Local Civic News Context — Ramnagara WTP Maintenance Reports',
      nameHi: 'स्थानीय नागरिक संदर्भ — रामनगरा WTP मरम्मत रिपोर्ट',
      date: 'Historical Civic Reports',
      coverageEn: 'Ramnagara 120 MLD Rising Main & Dependent Tanks',
      coverageHi: 'रामनगरा 120 MLD राइजिंग मेन व संबंधित टंकियाँ',
      dataType: 'historical',
      detailsEn: 'Recurring rising-main/valve repair shutdowns reported in local press (Naidunia/Bhaskar) showing need for proactive tanker planning & leak detection.',
      detailsHi: 'स्थानीय समाचारों में राइजिंग मेन/वाल्व मरम्मत से अस्थायी जल संकट का उदाहरण — जो त्वरित रिसाव पहचान व टैंकर नियोजन की आवश्यकता दर्शाता है।',
      url: 'https://www.naidunia.com/'
    }
  ],

  riskWeights: [
    { id: 'sourceVuln', weight: 0.35, labelEn: 'Source Seasonal Vulnerability', labelHi: 'स्रोत की मौसमी संवेदनशीलता' },
    { id: 'aquiferStress', weight: 0.25, labelEn: 'Local Aquifer / Geology Proxy', labelHi: 'भूजल एवं चट्टानी बनावट कारक' },
    { id: 'demandDensity', weight: 0.20, labelEn: 'Population & Activity Density', labelHi: 'जनसंख्या व गतिविधि घनत्व' },
    { id: 'reliabilityGap', weight: 0.20, labelEn: 'Historical Distribution Reliability Gap', labelHi: 'ऐतिहासिक वितरण विश्वसनीयता अंतर' }
  ]
};
