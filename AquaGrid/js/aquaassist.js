/**
 * AquaGrid Jabalpur — AquaAssist (Local Data-Grounded Demo Assistant)
 * Understands English, Hindi (Devanagari), and Hinglish.
 * Clearly labelled as a local demo assistant; never exposes API keys or invents live data.
 */

window.AQUAGRID_CHAT = {
  detectLanguage: function (text, uiLang) {
    if (/[\u0900-\u097F]/.test(text)) {
      return 'hi';
    }
    var lower = text.toLowerCase();
    var hinglishKeywords = [
      'paani', 'pani', 'kahan', 'kitna', 'kitni', 'kya', 'kaise', 'kyu', 'kyon',
      'khatra', 'samasya', 'madad', 'batao', 'bataye', 'bataiye', 'garmi', 'baarish',
      'barish', 'bhujal', 'aata', 'aaye', 'nahi', 'kare', 'karein', 'karna', 'mein',
      'se', 'ka', 'ki', 'ke', 'hai', 'ho', 'toh', 'abhi', 'peene', 'ganda', 'risav'
    ];
    var hits = 0;
    var words = lower.split(/[^a-z0-9]+/);
    for (var i = 0; i < words.length; i++) {
      if (hinglishKeywords.indexOf(words[i]) !== -1) {
        hits++;
      }
    }
    if (hits >= 1) {
      return 'hinglish';
    }
    // Check if clear English words are present
    if (/[a-z]{3,}/.test(lower)) {
      return 'en';
    }
    return uiLang === 'hi' ? 'hi' : 'en';
  },

  reply: function (query, uiLang, data, models, context) {
    var lang = this.detectLanguage(query, uiLang);
    var q = query.toLowerCase();
    var ctx = context || {};

    // Selected Map Item Context (Locality, Dam, WTP, or Storage Reservoir)
    if (ctx.selectedItem && ctx.selectedItem.data && q.indexOf('details') !== -1 || (ctx.selectedItem && ctx.selectedItem.data && q.indexOf('विवरण') !== -1)) {
      var sel = ctx.selectedItem;
      if (sel.kind === 'zone') {
        var zr = models.computeRiskScore(sel.data, data.riskWeights);
        if (lang === 'hi') {
          return (
            '📍 ' + sel.data.nameHi + ' — चयनित क्षेत्र विवरण (मॉडल):\n' +
            '• मॉडल जोखिम स्कोर: ' + zr.score + '/100 (' + (zr.level === 'high' ? 'उच्च' : zr.level === 'medium' ? 'मध्यम' : 'कम') + ')\n' +
            '• मुख्य कारक: ' + sel.data.reasonHi + '\n' +
            '• डेटा कवरेज: ' + sel.data.coveragePct + '% — ' + sel.data.uncertaintyHi + '\n' +
            '⚠️ नोट: यह संरचनात्मक मॉडल अनुमान है, लाइव कटौती की पुष्टि नहीं।'
          );
        }
        return (
          '📍 ' + sel.data.nameEn + ' — Selected Map Zone (Modelled):\n' +
          '• Modelled Risk Score: ' + zr.score + '/100 (' + zr.level.toUpperCase() + ')\n' +
          '• Key Factors: ' + sel.data.reasonEn + '\n' +
          '• Data Coverage: ' + sel.data.coveragePct + '% — ' + sel.data.uncertaintyEn + '\n' +
          '⚠️ Note: Structural risk estimate only, not a confirmed live outage.'
        );
      }
      if (sel.data) {
        if (lang === 'hi') {
          return (
            '🏗️ ' + sel.data.nameHi + ' (' + sel.data.dataType + '):\n' +
            '• क्षमता/भूमिका: ' + sel.data.capacityHi + '\n' +
            '• विवरण: ' + sel.data.notesHi + '\n' +
            '• स्रोत: ' + sel.data.source
          );
        }
        return (
          '🏗️ ' + sel.data.nameEn + ' (' + sel.data.dataType + '):\n' +
          '• Capacity/Role: ' + sel.data.capacityEn + '\n' +
          '• Details: ' + sel.data.notesEn + '\n' +
          '• Source: ' + sel.data.source
        );
      }
    }

    // 0. Ramnagara historical context
    if (q.indexOf('ramnagara') !== -1 || q.indexOf('रामनगरा') !== -1) {
      if (lang === 'hi') {
        return (
          '🏗️ रामनगरा WTP संदर्भ (ऐतिहासिक समाचार संदर्भ):\n' +
          '• स्थानीय समाचार रिपोर्टों (नईदुनिया/भास्कर) में 120 MLD रामनगरा संयंत्र की मुख्य पाइपलाइन व वाल्व मरम्मत के दौरान शहर के कई हिस्सों में अस्थायी जल आपूर्ति बाधा का उल्लेख हुआ है।\n' +
          '• यही कारण है कि एक्वाग्रिड रिसाव पहचान, टैंकर आवंटन सिम्युलेशन और घरेलू जल बचत को एक साथ जोड़ता है।\n' +
          '⚠️ नोट: यह ऐतिहासिक संदर्भ है — आज की लाइव कटौती का दावा नहीं करता।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🏗️ Ramnagara WTP Context (Historical Civic Reports):\n' +
          '• Local news reports mein 120 MLD Ramnagara plant ki rising-main pipeline aur valve repairs ke dauran temporary supply disruption ka zikr aaya hai.\n' +
          '• Isi wajah se AquaGrid leak reporting, FairShare tanker simulation aur conservation tools ko ek saath laata hai.\n' +
          '⚠️ Note: Yeh documented historical context hai, aaj ki live cut claim nahi hai.'
        );
      }
      return (
        '🏗️ Ramnagara WTP Context (Historical Civic Reports):\n' +
        '• Local civic reports (Naidunia/Bhaskar) documented temporary supply disruptions in parts of Jabalpur during rising-main pipeline and valve repairs at the 120 MLD Ramnagara WTP.\n' +
        '• AquaGrid uses this documented challenge to demonstrate why leak reporting, FairShare tanker planning, and household conservation matter.\n' +
        '⚠️ Note: This is historical context — AquaGrid does not claim a live outage today.'
      );
    }

    // 1. Specific locality risk questions (use explicit locality tokens, never generic "jabalpur")
    var localityKeywords = {
      'ranjhi-zone': ['ranjhi', 'gokulpur', 'रांझी', 'गोकुलपुर'],
      'adhartal-zone': ['adhartal', 'अधारताल'],
      'richhai-zone': ['richhai', 'रिछाई'],
      'civic-centre-zone': ['civic centre', 'civic center', 'marhatal', 'सिविक सेंटर', 'मढ़ाताल'],
      'sadar-zone': ['sadar', 'cantt', 'सदर'],
      'vijay-nagar-zone': ['vijay nagar', 'विजय नगर'],
      'civil-lines-zone': ['civil lines', 'सिविल लाइंस'],
      'nscb-medical-zone': ['medical', 'nscb', 'garha', 'मेडिकल', 'गढ़ा'],
      'jbp-junction-zone': ['jabalpur junction', 'junction', 'railway station', 'जंक्शन']
    };
    for (var i = 0; i < data.localityZones.length; i++) {
      var z = data.localityZones[i];
      var kwList = localityKeywords[z.id] || [z.nameEn.toLowerCase(), z.nameHi];
      var matchedZone = false;
      for (var kwIdx = 0; kwIdx < kwList.length; kwIdx++) {
        if (q.indexOf(kwList[kwIdx]) !== -1) {
          matchedZone = true;
          break;
        }
      }
      if (matchedZone) {
        var r = models.computeRiskScore(z, data.riskWeights);
        if (lang === 'hi') {
          return (
            '📍 ' + z.nameHi + ' — मॉडल जल जोखिम (सिम्युलेटेड / मॉडल):\n' +
            '• स्कोर: ' + r.score + '/100 (' + (r.level === 'high' ? 'उच्च' : r.level === 'medium' ? 'मध्यम' : 'कम') + ')\n' +
            '• कारण: ' + z.reasonHi + '\n' +
            '• डेटा कवरेज: ' + z.coveragePct + '% — ' + z.uncertaintyHi + '\n' +
            '⚠️ ध्यान दें: यह केवल मॉडल अनुमान है, आज की लाइव पानी कटौती की पुष्टि नहीं।'
          );
        }
        if (lang === 'hinglish') {
          return (
            '📍 ' + z.nameEn + ' — Modelled Water Risk (Simulated/Modelled):\n' +
            '• Score: ' + r.score + '/100 (' + r.level.toUpperCase() + ')\n' +
            '• Wajah: ' + z.reasonEn + '\n' +
            '• Data Coverage: ' + z.coveragePct + '% (' + z.uncertaintyEn + ')\n' +
            '⚠️ Note: Yeh sirf ek modelled risk hai, aaj ki confirmed water cut nahi.'
          );
        }
        return (
          '📍 ' + z.nameEn + ' — Modelled Water Risk (Simulated/Modelled):\n' +
          '• Score: ' + r.score + '/100 (' + r.level.toUpperCase() + ')\n' +
          '• Why: ' + z.reasonEn + '\n' +
          '• Data Coverage: ' + z.coveragePct + '% — ' + z.uncertaintyEn + '\n' +
          '⚠️ Note: This is a modelled structural risk indicator, not a confirmed live outage.'
        );
      }
    }

    // 1b. Rainwater Harvesting & Rainfall
    if (
      q.indexOf('rain') !== -1 || q.indexOf('harvest') !== -1 || q.indexOf('rwh') !== -1 ||
      q.indexOf('roof') !== -1 || q.indexOf('monsoon') !== -1 ||
      q.indexOf('वर्षा') !== -1 || q.indexOf('बारिश') !== -1 || q.indexOf('छत') !== -1 ||
      q.indexOf('baarish') !== -1 || q.indexOf('barish') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🌧️ जबलपुर वर्षा जल संचयन (RWH):\n' +
          '• जबलपुर की सामान्य वार्षिक वर्षा (IMD): 1,331.1 मिमी (~91% जून–सितंबर में, अगस्त में सर्वाधिक 432.1 मिमी)।\n' +
          '• सूत्र: संभावित संग्रह (लीटर) = छत का क्षेत्रफल (m²) × वर्षा (मिमी) × दक्षता (0.70–0.85)।\n' +
          '• उदाहरण: 100 वर्ग मीटर RCC छत (80% दक्षता) से सालाना ~1,06,488 लीटर पानी संचित हो सकता है।\n' +
          '👉 "उपयोग व वर्षा जल" टैब में अपने घर के हिसाब से गणना करें।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🌧️ Jabalpur Rainwater Harvesting (RWH):\n' +
          '• Jabalpur ki normal annual rainfall (IMD): 1,331.1 mm (~91% June–September mein).\n' +
          '• Formula: Collection (Litres) = Roof Area (m²) × Rainfall (mm) × Efficiency (0.70–0.85).\n' +
          '• Example: 100 sq.m RCC roof (80% efficiency) saal mein ~1,06,488 Litres paani jama kar sakti hai.\n' +
          '👉 "Usage & Rainwater" tab mein apna roof area daal kar exact check karein.'
        );
      }
      return (
        '🌧️ Jabalpur Rainwater Harvesting (RWH):\n' +
        '• Normal Annual Rainfall (IMD): 1,331.1 mm (~91% falls in June–September; August peaks at 432.1 mm).\n' +
        '• Formula: Potential Litres = Roof Area (m²) × Rainfall (mm) × Collection Efficiency (0.70–0.85).\n' +
        '• Example: A 100 m² concrete roof at 80% efficiency can capture ~106,488 Litres/year.\n' +
        '👉 Open the "Usage & Rainwater" section to compute monthly potential for your roof.'
      );
    }

    // 1c. Household Usage & Conservation
    if (
      q.indexOf('conser') !== -1 || q.indexOf('save') !== -1 || q.indexOf('household') !== -1 ||
      q.indexOf('usage') !== -1 || q.indexOf('bachat') !== -1 || q.indexOf('कम खपत') !== -1 ||
      q.indexOf('संरक्षण') !== -1 || q.indexOf('बचत') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🏡 घरेलू जल संरक्षण व उपयोग:\n' +
          '• राष्ट्रीय CPHEEO शहरी मानक: 135 लीटर प्रति व्यक्ति प्रति दिन (LPCD)।\n' +
          '• सरल बचत कदम: टपकते नल ठीक करें, टंकी में ऑटो-फ्लोट स्विच लगाएं, RO का बचा पानी पोछे/बागवानी में उपयोग करें।\n' +
          '👉 "उपयोग व वर्षा जल" टैब में अपने परिवार की दैनिक खपत व बचत जांचें।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🏡 Ghar par Paani Bachane ke Aasan Tarike:\n' +
          '• National CPHEEO Urban Norm: 135 Litres per person per day (LPCD).\n' +
          '• Tips: Tap leak theek karein, overhead tank mein float switch lagayein, aur RO reject paani mop/plants mein use karein.\n' +
          '👉 "Usage & Rainwater" tab mein apni family ka daily consumption calculate karein.'
        );
      }
      return (
        '🏡 Household Water Usage & Conservation:\n' +
        '• Benchmark: CPHEEO urban norm is 135 Litres per person per day (LPCD).\n' +
        '• Quick wins: Fix dripping taps, fit an overhead tank float switch, and reuse RO reject water for mopping/plants.\n' +
        '👉 Use the Household Consumption Calculator in "Usage & Rainwater" to estimate your monthly savings.'
      );
    }

    // 1d. Tanker / FairShare / Priority allocation
    if (
      q.indexOf('tanker') !== -1 || q.indexOf('fairshare') !== -1 || q.indexOf('allocat') !== -1 ||
      q.indexOf('टैंकर') !== -1 || q.indexOf('फेयरशेयर') !== -1 || q.indexOf('बंटवारा') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🚚 फेयरशेयर व टैंकर आवंटन सिम्युलेटर:\n' +
          '• कठोर नियम: कुल आवंटित पानी कभी भी उपलब्ध आपूर्ति से अधिक नहीं होता।\n' +
          '• समान बंटवारा बनाम प्राथमिकता: प्राथमिकता नियम संकट के समय अस्पतालों (जैसे मेडिकल कॉलेज) और घने आवासीय क्षेत्रों को पहले बचाता है।\n' +
          '• टैंकर गणना: कमी (MLD) × 1,000 ÷ टैंकर क्षमता (KL) से अनुमानित राहत फेरे निकलते हैं। (केवल सिम्युलेशन — वास्तविक ऑर्डर नहीं)।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🚚 FairShare & Tanker Allocation Simulator:\n' +
          '• Hard Rule: Total allocated water kabhi bhi available supply se zyada nahi ho sakta.\n' +
          '• Priority vs Equal: Priority mode hospitals aur ghani residential bastiyon ko pehle protect karta hai.\n' +
          '• Simulated Tankers: Remaining shortage ko 5/10/15 KL tanker trips mein dikhata hai (sirf planning demo hai, real order nahi).'
        );
      }
      return (
        '🚚 FairShare & Tanker Allocation Simulator:\n' +
        '• Conservation Rule: Total allocated water can NEVER exceed available supply.\n' +
        '• Priority vs. Equal: Equal splits ignore demand size, while Priority-Based FairShare protects hospitals (e.g., NSCB Medical) and residential zones first.\n' +
        '• Simulated Tanker Trips: Shows approximate 5/10/15 KL relief trips for remaining gaps (simulation only — does not issue real orders).'
      );
    }

    // 1e. Risk Formula explanation
    if (q.indexOf('risk') !== -1 || q.indexOf('formula') !== -1 || q.indexOf('जोखिम') !== -1) {
      if (lang === 'hi') {
        return (
          '⚖️ मॉडल जोखिम सूत्र (कुल 100%):\n' +
          '• 35% स्रोत की मौसमी संवेदनशीलता + 25% भूजल/चट्टानी कारक + 20% जनसंख्या घनत्व + 20% ऐतिहासिक विश्वसनीयता अंतर।\n' +
          '• स्कोर ≥65 उच्च (मॉडल), 45–64 मध्यम, <45 कम माना गया है।\n' +
          '⚠️ यह संरचनात्मक दबाव सूचकांक है — आज की लाइव कटौती नहीं।'
        );
      }
      return (
        '⚖️ Modelled Risk Formula (Weights = 100%):\n' +
        '• 35% Source Seasonal Vulnerability + 25% Aquifer/Geology Proxy + 20% Demand Density + 20% Historical Reliability Gap.\n' +
        '• Scores ≥65 = High (Modelled), 45–64 = Medium, <45 = Low.\n' +
        '⚠️ Remember: This shows structural risk & data uncertainty, not confirmed live outages.'
      );
    }

    // 1f. Specific Infrastructure items (Dams / WTPs)
    for (var j = 0; j < data.infrastructure.length; j++) {
      var inf = data.infrastructure[j];
      var infFirst = inf.nameEn.toLowerCase().split(/[\s\(]+/)[0];
      if (q.indexOf(infFirst) !== -1 || q.indexOf(inf.nameHi) !== -1) {
        if (lang === 'hi') {
          return (
            '🏗️ ' + inf.nameHi + ' (' + inf.dataType + '):\n' +
            '• क्षमता/भूमिका: ' + inf.capacityHi + '\n' +
            '• विवरण: ' + inf.notesHi + '\n' +
            '• स्रोत: ' + inf.source
          );
        }
        return (
          '🏗️ ' + inf.nameEn + ' (' + inf.dataType + '):\n' +
          '• Capacity/Role: ' + inf.capacityEn + '\n' +
          '• Details: ' + inf.notesEn + '\n' +
          '• Source: ' + inf.source
        );
      }
    }

    // 1g. Storage Infrastructure / OHT / Reservoirs
    if (
      q.indexOf('storage') !== -1 || q.indexOf('oht') !== -1 || q.indexOf('overhead') !== -1 ||
      q.indexOf('भंडारण') !== -1 || q.indexOf('टंकी') !== -1 || q.indexOf('tanki') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🗄️ जबलपुर जल भंडारण ढांचा:\n' +
          '• कच्चे पानी का मुख्य भंडारण बरगी बांध (3,920 MCM कुल / 3,180 MCM जीवंत क्षमता), परियट बांध व खंदारी बांध में है।\n' +
          '• शुद्ध पानी नगर निगम ओवरहेड टैंकों (OHT) से वार्डों में जाता है (JMC / AMRUT 2.0 रिपोर्टों में वर्णित), हालांकि सभी OHT की पूर्ण GPS सूची सार्वजनिक नहीं है।\n' +
          'ℹ️ इसलिए मानचित्र पर काल्पनिक OHT बिंदु नहीं दिखाए गए हैं।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🗄️ Jabalpur Water Storage Infrastructure:\n' +
          '• Raw water storage Bargi Dam (3,180 MCM live / 3,920 MCM gross), Pariyat Dam aur Khandari Dam mein hai.\n' +
          '• Treated water municipal Overhead Tanks (OHTs) ke zariye wards mein jaata hai, lekin sabhi OHT ke GPS coordinates open public record mein nahi hain.\n' +
          'ℹ️ Isliye AquaGrid map par fake OHT pins nahi banata.'
        );
      }
      return (
        '🗄️ Jabalpur Water Storage Infrastructure:\n' +
        '• Raw-water storage is anchored by Bargi Dam (3,920 MCM gross / 3,180 MCM live), alongside Pariyat and Khandari reservoirs.\n' +
        '• Treated water is supplied via zonal Overhead Tanks (OHTs) under JMC/AMRUT, though a complete public OHT GPS & capacity registry is unavailable.\n' +
        'ℹ️ AquaGrid discloses this gap transparently instead of fabricating OHT coordinates.'
      );
    }

    // 2. Water sources / Bargi / Narmada / Pariyat / Khandari
    if (
      q.indexOf('source') !== -1 || q.indexOf('where') !== -1 || q.indexOf('bargi') !== -1 ||
      q.indexOf('narmada') !== -1 || q.indexOf('pariyat') !== -1 || q.indexOf('khandari') !== -1 ||
      q.indexOf('स्रोत') !== -1 || q.indexOf('कहाँ') !== -1 || q.indexOf('बरगी') !== -1 ||
      q.indexOf('नर्मदा') !== -1 || q.indexOf('परियट') !== -1 || q.indexOf('खंदारी') !== -1 ||
      q.indexOf('kahan') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '💧 जबलपुर के मुख्य जल स्रोत (सत्यापित व ऐतिहासिक रिकॉर्ड):\n' +
          '1. नर्मदा नदी / बरगी बांध (3,180 MCM जीवंत भंडारण) — लालपुर WTP (97 MLD) का मुख्य स्रोत।\n' +
          '2. परियट बांध व फगुआ नाला — रांझी WTP (54 MLD स्थापित) को पानी देता है; कम मानसून में गर्मियों में स्तर घट सकता है।\n' +
          '3. खंदारी बांध व गौर नदी — भोंगाद्वार WTP (27 MLD) का स्रोत।\n' +
          '4. भूजल सहारा — UN-Habitat के अनुसार लगभग 20 MLD नलकूपों/हैंडपंप से।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '💧 Jabalpur ko paani 3 main surface sources aur groundwater se milta hai (Verified & Historical data):\n' +
          '1. Narmada River / Bargi Dam (3,180 MCM live storage) — Lalpur WTP (97 MLD) ko feed karta hai.\n' +
          '2. Pariyat Dam & Phagua Nallah — Ranjhi WTP (54 MLD installed) ko feed karta hai; kam baarish mein garmi mein level gir sakta hai.\n' +
          '3. Khandari Dam & Gaur River — Bhongadwar WTP (27 MLD) ke liye.\n' +
          '4. Groundwater — UN-Habitat baseline ke hisaab se ~20 MLD borewells/handpumps se.'
        );
      }
      return (
        '💧 Jabalpur gets its municipal water from 3 surface systems plus groundwater (Verified & Historical records):\n' +
        '1. Narmada River / Bargi Dam (3,180 MCM live capacity) — feeds Lalpur WTP (97 MLD).\n' +
        '2. Pariyat Dam & Phagua Nallah — feeds Ranjhi WTP (54 MLD installed); rain-fed and sensitive in dry summers.\n' +
        '3. Khandari Dam & Gaur River — feeds Bhongadwar WTP (27 MLD).\n' +
        '4. Groundwater — ~20 MLD historical augmentation via municipal tube wells & hand pumps (UN-Habitat WDM).'
      );
    }

    // 3. WTP Capacity / Supply / MLD / NRW / Leakage stats
    if (
      q.indexOf('capacity') !== -1 || q.indexOf('mld') !== -1 || q.indexOf('supply') !== -1 ||
      q.indexOf('wtp') !== -1 || q.indexOf('lalpur') !== -1 || q.indexOf('nrw') !== -1 ||
      q.indexOf('क्षमता') !== -1 || q.indexOf('आपूर्ति') !== -1 || q.indexOf('कितनी') !== -1 ||
      q.indexOf('kitna') !== -1 || q.indexOf('kitni') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🏭 जबलपुर जल शोधन व आपूर्ति आंकड़े:\n' +
          '• प्रलेखित WTP कुल स्थापित क्षमता (गणना): 178 MLD — लालपुर (97 MLD), रांझी (54 MLD), भोंगाद्वार (27 MLD)।\n' +
          '• UN-Habitat ऐतिहासिक आधार: ~130 MLD सतही जल + ~20 MLD भूजल (~150 MLD कुल), दैनिक आपूर्ति औसतन 2–3 घंटे।\n' +
          '• जल हानि (NRW): म.प्र. के अध्ययन शहरों में 33%–60% अराजस्व जल हानि दर्ज की गई।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🏭 Jabalpur Water Capacity & Supply Facts:\n' +
          '• Total documented WTP installed capacity (Calculated): 178 MLD — Lalpur (97), Ranjhi (54), Bhongadwar (27).\n' +
          '• UN-Habitat historical baseline: ~130 MLD surface + ~20 MLD groundwater (~150 MLD), supply ~2–3 hours/day.\n' +
          '• Leakage / Non-Revenue Water (NRW): MP cities mein 33%–60% paani distribution mein loss hota hai.'
        );
      }
      return (
        '🏭 Jabalpur Water Capacity & Supply Facts:\n' +
        '• Documented WTP Installed Capacity (Calculated): 178 MLD — Lalpur (97 MLD), Ranjhi (54 MLD), Bhongadwar (27 MLD).\n' +
        '• Historical Baseline (UN-Habitat WDM): ~130 MLD treated surface water + ~20 MLD groundwater (~2–3 hours/day supply).\n' +
        '• Distribution Losses: UN-Habitat audits across MP project cities documented 33%–60% Non-Revenue Water (NRW).'
      );
    }

    // 4. Groundwater / CGWB / Borewell
    if (
      q.indexOf('ground') !== -1 || q.indexOf('cgwb') !== -1 || q.indexOf('bore') !== -1 ||
      q.indexOf('aquifer') !== -1 || q.indexOf('भूजल') !== -1 || q.indexOf('बोरवेल') !== -1 ||
      q.indexOf('bhujal') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🌍 CGWB जिला भूजल स्थिति (सत्यापित मूल्यांकन):\n' +
          '• श्रेणी: सुरक्षित (Safe) — भूजल दोहन स्तर 51.3%–55.6% (70% सीमा से नीचे)।\n' +
          '• वार्षिक पुनर्भरण: 61,273–64,498 ha.m | शुद्ध निकालने योग्य: 59,613–61,296 ha.m | कुल दोहन: 31,449–34,077 ha.m।\n' +
          '• सलाह: पूरा जिला सुरक्षित है, पर कठोर चट्टानी व घने शहरी इलाकों में वर्षा जल संचयन ज़रूरी है।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🌍 CGWB Jabalpur District Groundwater Status (Verified):\n' +
          '• Category: "Safe" — stage of extraction 51.3%–55.6% hai (70% limit se neeche).\n' +
          '• Annual Recharge: 61,273–64,498 ha.m | Total Extraction: 31,449–34,077 ha.m.\n' +
          '• Note: District safe hai, par hard-rock aur dense city pockets mein garmi mein level gir sakta hai — rooftop rainwater harvesting helpful hai.'
        );
      }
      return (
        '🌍 CGWB Jabalpur District Groundwater Status (Verified Assessment):\n' +
        '• Overall Category: Safe (stage of extraction: 51.3%–55.6%, well below the 70% semi-critical threshold).\n' +
        '• Annual Recharge: 61,273–64,498 ha.m | Net Extractable: 59,613–61,296 ha.m | Total Extraction: 31,449–34,077 ha.m.\n' +
        '• Local Note: Despite district-level safety, hard-rock uplands can dip seasonally; CGWB recommends rooftop rainwater harvesting in urban Jabalpur.'
      );
    }

    // 5. Population / Census / Demand / LPCD
    if (
      q.indexOf('pop') !== -1 || q.indexOf('census') !== -1 || q.indexOf('demand') !== -1 ||
      q.indexOf('lpcd') !== -1 || q.indexOf('ward') !== -1 || q.indexOf('जनसंख्या') !== -1 ||
      q.indexOf('मांग') !== -1 || q.indexOf('वार्ड') !== -1 || q.indexOf('aabadi') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '👥 जनसंख्या व जल मांग:\n' +
          '• 2011 जनगणना (ऐतिहासिक): JMC सीमा में 10,55,525 निवासी (शहरी संकुल 10,81,677), 79 वार्ड, ~263.49 वर्ग किमी।\n' +
          '• 2026 अनुमान (Estimated): ~13.3 लाख निवासी।\n' +
          '• मानक मांग: CPHEEO 135 LPCD के हिसाब से केवल घरेलू मांग ~180 MLD (सभी क्षेत्रों सहित ~190 MLD अनुमानित)।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '👥 Population & Water Demand:\n' +
          '• Census 2011 (Historical): JMC Proper mein 10.56 lakh log (UA: 10.82 lakh), 79 wards, ~263.49 sq. km.\n' +
          '• 2026 Estimate: ~13.3 lakh population (kyunki 2011 ke baad official census nahi hua).\n' +
          '• Demand: CPHEEO 135 LPCD norm ke hisaab se household demand ~180 MLD aur total estimated demand ~190 MLD banti hai.'
        );
      }
      return (
        '👥 Population & Water Demand:\n' +
        '• Census 2011 (Historical): 1,055,525 in JMC Proper (1,081,677 Urban Agglomeration), 79 wards, ~263.49 sq. km.\n' +
        '• 2026 Projection (Estimated): ~13.3 lakh residents.\n' +
        '• Demand Benchmark: At CPHEEO 135 LPCD, household need is ~180 MLD (~190 MLD illustrative total across all sectors).'
      );
    }

    // 6. Citizen Help / Leakage / Disruption / Contamination / FairShare / Predictions
    if (
      q.indexOf('leak') !== -1 || q.indexOf('complain') !== -1 || q.indexOf('help') !== -1 ||
      q.indexOf('dirty') !== -1 || q.indexOf('shortage') !== -1 || q.indexOf('कम') !== -1 ||
      q.indexOf('लीक') !== -1 || q.indexOf('रिसाव') !== -1 || q.indexOf('शिकायत') !== -1 ||
      q.indexOf('मदद') !== -1 || q.indexOf('गंदा') !== -1 || q.indexOf('madad') !== -1 ||
      q.indexOf('paani kam') !== -1 || q.indexOf('samasya') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '🛠️ जल समस्या होने पर क्या करें:\n' +
          '1. पाइप रिसाव: नजदीकी लैंडमार्क के साथ फोटो लें और जबलपुर नगर निगम (JMC) वार्ड कार्यालय या म.प्र. सीएम हेल्पलाइन (181) पर रिपोर्ट करें।\n' +
          '2. कम दबाव: पड़ोसियों से जांचें और घर का इनलेट/फ्लोट वाल्व देखें।\n' +
          '3. गंदा पानी: तुरंत पीना बंद करें, उबालकर पिएं और JMC को सूचित करें।\n' +
          'ℹ️ नोट: एक्वाग्रिड सीधे आधिकारिक शिकायत दर्ज नहीं करता।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '🛠️ Paani ki samasya (leak, kam pressure ya ganda paani) ho to:\n' +
          '1. Pipe Leak: Landmark ke saath photo lein aur Jabalpur Municipal Corporation (JMC) ward office ya MP CM Helpline (181) par report karein.\n' +
          '2. Kam Pressure: Padosiyon se check karein ki poore area mein issue hai ya sirf ghar ke valve mein.\n' +
          '3. Ganda Paani: Peena turant band karein, ubaal kar use karein aur JMC ko batayein.\n' +
          'ℹ️ Note: AquaGrid official complaint submit nahi karta — sirf sahi jaankari deta hai.'
        );
      }
      return (
        '🛠️ Citizen Action Steps:\n' +
        '1. Pipe Leak: Capture a photo with the nearest street landmark and report to your JMC ward office or MP CM Helpline (181).\n' +
        '2. Low Pressure: Check with neighbors and inspect your household inlet & tank float valve.\n' +
        '3. Discolored/Smelly Water: Stop drinking immediately, boil water, and alert JMC to check cross-connections.\n' +
        'ℹ️ Disclaimer: AquaGrid cannot submit official municipal complaints directly.'
      );
    }

    // 7. FairShare / Predictions / Charts explanation
    if (
      q.indexOf('chart') !== -1 || q.indexOf('fairshare') !== -1 || q.indexOf('predict') !== -1 ||
      q.indexOf('चार्ट') !== -1 || q.indexOf('फेयरशेयर') !== -1 || q.indexOf('अनुमान') !== -1
    ) {
      if (lang === 'hi') {
        return (
          '📊 चार्ट व सिम्युलेटर कैसे समझें:\n' +
          '• "आंकड़े" टैब में हर चार्ट के नीचे 3 सवालों के जवाब हैं: यह क्या दिखाता है, इसका क्या अर्थ है, और यह क्यों महत्वपूर्ण है।\n' +
          '• "भविष्य अनुमान" में आप मानसून व रिसाव (NRW) बदलकर देख सकते हैं कि रिसाव घटाने से कितना पानी बचता है।\n' +
          '• "फेयरशेयर" में कुल आवंटित पानी कभी भी उपलब्ध आपूर्ति से अधिक नहीं होता — प्राथमिकता मोड अस्पताल व घरों को पहले बचाता है।'
        );
      }
      if (lang === 'hinglish') {
        return (
          '📊 Charts aur Simulators kaise samjhein:\n' +
          '• Statistics tab mein har chart ke neeche 3 clear answers hain: What it shows, What it means, Why it matters.\n' +
          '• Predictions tab mein aap monsoon aur leakage (NRW) sliders chala kar dekh sakte hain ki pipe leak kam karne se kitna paani bachta hai.\n' +
          '• FairShare tab mein allocated water kabhi bhi available supply se zyada nahi ho sakta.'
        );
      }
      return (
        '📊 How to Read Charts & Simulators:\n' +
        '• In Statistics, every chart includes a 3-part citizen guide: What it shows, What it means, and Why it matters.\n' +
        '• In Predictions, adjust monsoon inflow and NRW leakage to see how reducing pipe losses adds delivered water.\n' +
        '• In FairShare, total allocated water is strictly capped ≤ available supply; Priority mode protects public services & homes first.'
      );
    }

    // Default helpful response (includes active page context hint)
    var secHint = ctx.activeSection ? ' [' + ctx.activeSection + ']' : '';
    if (lang === 'hi') {
      return (
        'मैं जबलपुर के जल आंकड़ों पर आधारित डेमो सहायक हूँ' + secHint + '। आप मुझसे पूछ सकते हैं:\n' +
        '• "जबलपुर को पानी कहाँ से मिलता है?"\n' +
        '• "रांझी / अधारताल / विजय नगर का मॉडल जोखिम क्या है?"\n' +
        '• "वर्षा जल संचयन (RWH) की गणना कैसे होती है?"\n' +
        '• "रामनगरा संदर्भ या फेयरशेयर टैंकर नियम समझाएं"'
      );
    }
    if (lang === 'hinglish') {
      return (
        'Main AquaAssist hoon (local data-grounded demo)' + secHint + '. Aap mujhse pooch sakte hain:\n' +
        '• "Jabalpur ko paani kahan se aata hai?"\n' +
        '• "Ranjhi ya Adhartal ka modelled risk batao"\n' +
        '• "Baarish ka paani (RWH) kaise bachaye?"\n' +
        '• "Paani leak ho ya kam aaye to kya karein?"'
      );
    }
    return (
      'I am AquaAssist (Local Data-Grounded Demo)' + secHint + '. Try asking me:\n' +
      '• "Where does Jabalpur get its water?"\n' +
      '• "Explain Ranjhi or Civil Lines modelled risk"\n' +
      '• "How does rainwater harvesting work in Jabalpur?"\n' +
      '• "Explain FairShare tanker allocation or Ramnagara context"\n' +
      '• "What should I do about a pipe leak?"'
    );
  }
};
