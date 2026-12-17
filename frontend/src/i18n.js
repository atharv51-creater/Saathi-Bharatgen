export const UI_COPY = {
  en: {
    brand: "Saathi",
    nav: {
      home: "Home",
      categories: "Categories",
      insights: "Insights",
      emergency: "Help & 112"
    },
    megaMenu: {
      homeTitle: "Home Living",
      homeItems: [
        { label: "One-handed dressing", query: "button shirt with one hand", cat: "home" },
        { label: "Kitchen & cooking safety", query: "cooking with one hand", cat: "home" },
        { label: "Safe bathing setup", query: "afraid of slipping while bathing", cat: "home" }
      ],
      outsideTitle: "Outside & Transit",
      outsideItems: [
        { label: "Boarding buses safely", query: "boarding a bus", cat: "outside" },
        { label: "Crossing busy roads", query: "crossing a busy road", cat: "outside" },
        { label: "Accessible restrooms", query: "finding accessible toilet", cat: "outside" }
      ],
      bankTitle: "Bank & Hospital",
      bankItems: [
        { label: "Using an ATM independently", query: "using an ATM", cat: "bank" },
        { label: "Hospital registration help", query: "hospital queue and registration", cat: "bank" },
        { label: "Signing & bank forms", query: "signature or bank form help", cat: "bank" }
      ],
      studyTitle: "Study & Work",
      studyItems: [
        { label: "Exam scribe & extra time", query: "extra time or scribe in exam", cat: "study" },
        { label: "Library & reading access", query: "cannot reach library shelves", cat: "study" },
        { label: "Workplace accommodations", query: "job training or workplace support", cat: "study" }
      ]
    },
    actions: {
      saved: "Saved",
      toggleThemeLight: "Switch to light mode",
      toggleThemeDark: "Switch to dark mode",
      openMenu: "Open menu",
      closeMenu: "Close menu"
    },
    hero: {
      kicker: "Accessible Support Portal",
      headlineLine1: "Everyday Help for",
      headlineAccent: "Independent Living.",
      subtitle:
        "Describe any daily challenge in your own words to find practical steps, assistive aids, and a ready-to-show sentence for others—in English, Hindi, or Marathi.",
      formLabel: "What do you need help with?",
      placeholder: "Example: I cannot button my shirt with one hand, or I need help at an ATM...",
      categoryLabel: "Life Area",
      answerLangLabel: "Reasoning & Answer Language (23)",
      submitBtn: "Find & Reason",
      searchingBtn: "Reasoning...",
      quickTryLabel: "Quick examples:",
      quickPrompts: [
        { label: "Buttoning a shirt", q: "I cannot button my shirt with one hand", cat: "home" },
        { label: "Using an ATM", q: "I need help using a bank ATM", cat: "bank" },
        { label: "Boarding a bus", q: "How do I get help boarding a bus", cat: "outside" },
        { label: "Exam extra time", q: "I need extra time or a scribe for exams", cat: "study" }
      ],
      validationMin: "Please type at least 2 characters to search."
    },
    categories: {
      "": "All Areas",
      home: "Home",
      outside: "Outside",
      bank: "Bank & Hospital",
      study: "Study & Work"
    },
    stats: {
      guidesLabel: "Assistive Guides",
      guidesSub: "Browse directory",
      langsLabel: "Reasoning Languages",
      langsSub: "English + 22 Indian Languages",
      areasLabel: "Everyday Life Areas",
      areasSub: "Filter by area",
      sosLabel: "Emergency Helpline",
      sosSub: "Call 112 anytime"
    },
    workspace: {
      title: "Assistive Guidance & Reasoning Workspace",
      tabs: {
        search: "Search & Reasoning",
        browse: "Browse Guides",
        saved: "Saved Guides"
      },
      langControlLabel: "Language",
      fallbackLangNotice: (langName) =>
        `Pre-written guide is shown in English (${langName} translation not yet available).`,
      reasoningCardLabel: "Multilingual Reasoning",
      reasoningWhyLabel: "Why This Approach Works",
      reasoningRetry: "Retry reasoning",
      adaptInLang: (langName) => `Reason in ${langName}`,
      filterAll: "All",
      searchingStatus: "Finding guides and reasoning in your chosen language...",
      resultsFound: (n) => `${n} matching ${n === 1 ? "guide" : "guides"} found`,
      noMatch:
        "No exact pre-stored guide matched those words, so refer to the personalized reasoning card above or browse all guides.",
      searchError: "Could not complete search right now. Please try again.",
      emptySearchPrompt:
        "Describe a challenge in the search box above or select a quick example to generate step-by-step reasoning, aids, and a communication card in any of the 23 languages.",
      emptySaved:
        "No guides saved yet. Click Save on any guide card to keep it handy offline in your browser.",
      matchScore: (pct) => `${pct}% match`,
      stepsLabel: "Practical Steps",
      aidsLabel: "Helpful Aids",
      sayLabel: "Ready Sentence to Show Others",
      copyPhrase: "Copy phrase",
      copied: "Copied",
      readAloud: "Read aloud",
      stopReading: "Stop audio",
      saveGuide: "Save",
      savedGuide: "Saved",
      sourceNote: "Source:",
      draftNote: "Draft guide — confirm with a therapist or doctor where applicable.",
      verifiedNote: "Reviewed guide.",
      sourceFilter: "Data Source",
      moreSources: (n) => `${n} more`,
      lessSources: "Less"
    },
    analytics: {
      eyebrow: "Dataset & Multilingual Coverage",
      title: "Coverage & 23-Language Readiness",
      chartTitle: "Guides by Life Area",
      chartCenterLabel: "Guides",
      chartHint: "Select any segment or row to filter guides",
      readinessTitle: "Language & Reasoning Readiness",
      readinessItems: [
        { key: "ai23", label: "23-Language Reasoning Engine", status: "English + 22 Scheduled", pct: 100, tone: "green" },
        { key: "base3", label: "Pre-Indexed Offline Base (EN · HI · MR)", status: "100% Indexed", pct: 100, tone: "green" }
      ],
      languagesMatrixTitle: "Select Any of the 23 Supported Languages",
      expertReviewLabel: "Specialist Verification Progress",
      expertStatusPending: (checked, total) => `${checked} of ${total} verified · Expert review ongoing`
    },
    services: {
      eyebrow: "Quick Access",
      title: "Featured Support Areas",
      subtitle: "Select a daily situation to jump directly to relevant guides and ready-to-show phrases.",
      items: [
        {
          id: "home-care",
          cat: "home",
          query: "",
          title: "Home & Self-Care",
          desc: "One-handed dressing, safe bathing, kitchen tools, and daily routines."
        },
        {
          id: "outside-transit",
          cat: "outside",
          query: "",
          title: "Outside & Transit",
          desc: "Bus boarding, road crossings, crowds, and accessible public spaces."
        },
        {
          id: "banking-atm",
          cat: "bank",
          query: "ATM bank card signature",
          title: "Banking & ATMs",
          desc: "Accessible counters, audio ATMs, signatures, and branch assistance."
        },
        {
          id: "hospital-health",
          cat: "bank",
          query: "hospital doctor medicine prescription",
          title: "Hospitals & Clinics",
          desc: "Priority queues, clear prescription instructions, and clinic visits."
        },
        {
          id: "study-exams",
          cat: "study",
          query: "exam scribe library notes",
          title: "Study & Exams",
          desc: "Scribe requests, extra time rules, library access, and note-taking aids."
        },
        {
          id: "work-skills",
          cat: "study",
          query: "job workplace skill training computer",
          title: "Workplace & Skills",
          desc: "Reasonable accommodations, skill training centers, and assistive tech."
        }
      ]
    },
    emergency: {
      floatingLabel: "Emergency 112",
      title: "Immediate Emergency Help",
      subtitle: "Tap to dial India's unified emergency helpline or show a message card to someone nearby.",
      callNow: "Call 112 Now",
      helplineLabel: "Mental Health & Disability Support (Kiran):",
      helplineNumber: "1800-599-0019",
      phrasesTitle: "Emergency Phrases to Show Others",
      phrases: [
        {
          lang: "en",
          label: "English",
          text: "I have a disability and need urgent help. Please stay with me or call 112."
        },
        {
          lang: "hi",
          label: "हिन्दी",
          text: "मैं दिव्यांग हूँ और मुझे तुरंत मदद चाहिए। कृपया मेरे साथ रुकें या 112 पर कॉल करें।"
        },
        {
          lang: "mr",
          label: "मराठी",
          text: "मला दिव्यांगत्व आहे आणि तातडीची मदत हवी आहे. कृपया माझ्यासोबत थांबा किंवा 112 वर कॉल करा."
        }
      ]
    },
    footer: {
      tagline:
        "Everyday assistive guidance designed for dignity, clarity, and multilingual access across English, Hindi, and Marathi.",
      quickLinksTitle: "Life Areas",
      helplinesTitle: "Support & Helplines",
      helplines: [
        "Emergency Services: 112 (24/7)",
        "Kiran Helpline: 1800-599-0019",
        "Accessible offline-saved browser bookmarks"
      ],
      notesTitle: "About This Portal",
      notesBody:
        "Guidance cards are stored locally and retrieved via semantic or multilingual search. Confirm medical or therapy recommendations with a specialist.",
      copyright: "Saathi Assistive Support Portal · Built for inclusive everyday access."
    }
  },
  hi: {
    brand: "साथी",
    nav: {
      home: "मुख्य पृष्ठ",
      categories: "श्रेणियाँ",
      insights: "आँकड़े",
      emergency: "सहायता व 112"
    },
    megaMenu: {
      homeTitle: "घर और दैनिक जीवन",
      homeItems: [
        { label: "एक हाथ से कपड़े पहनना", query: "एक हाथ से शर्ट के बटन", cat: "home" },
        { label: "रसोई और खाना बनाना", query: "एक हाथ से खाना बनाना", cat: "home" },
        { label: "बाथरूम में सुरक्षा", query: "नहाते समय फिसलने का डर", cat: "home" }
      ],
      outsideTitle: "बाहर और यात्रा",
      outsideItems: [
        { label: "बस में चढ़ना", query: "बस में चढ़ने में मदद", cat: "outside" },
        { label: "व्यस्त सड़क पार करना", query: "सड़क पार करने में मदद", cat: "outside" },
        { label: "सुलभ शौचालय खोजना", query: "सुलभ शौचालय", cat: "outside" }
      ],
      bankTitle: "बैंक और अस्पताल",
      bankItems: [
        { label: "एटीएम का उपयोग", query: "एटीएम इस्तेमाल करने में मदद", cat: "bank" },
        { label: "अस्पताल पंजीकरण सहायता", query: "अस्पताल में पंजीकरण", cat: "bank" },
        { label: "बैंक फॉर्म व हस्ताक्षर", query: "बैंक फॉर्म हस्ताक्षर", cat: "bank" }
      ],
      studyTitle: "पढ़ाई और कार्यस्थल",
      studyItems: [
        { label: "परीक्षा में अतिरिक्त समय", query: "परीक्षा में अतिरिक्त समय या लेखक", cat: "study" },
        { label: "पुस्तकालय सहायता", query: "पुस्तकालय की अलमारियों तक", cat: "study" },
        { label: "कार्यस्थल व कौशल प्रशिक्षण", query: "काम का हुनर या ऑफिस बदलाव", cat: "study" }
      ]
    },
    actions: {
      saved: "सहेजे गए",
      toggleThemeLight: "लाइट मोड चुनें",
      toggleThemeDark: "डार्क मोड चुनें",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें"
    },
    hero: {
      kicker: "सुलभ सहायता पोर्टल",
      headlineLine1: "आत्मनिर्भर जीवन के लिए",
      headlineAccent: "हर दिन की सरल मदद।",
      subtitle:
        "अपनी समस्या को अपने शब्दों में लिखें और व्यावहारिक कदम, सहायक उपकरण तथा दूसरों को दिखाने के लिए तैयार वाक्य पाएँ—अंग्रेज़ी, हिन्दी या मराठी में।",
      formLabel: "आपको किस काम में मदद चाहिए?",
      placeholder: "उदाहरण: मैं एक हाथ से शर्ट के बटन नहीं लगा सकता, या मुझे एटीएम में मदद चाहिए...",
      categoryLabel: "जीवन क्षेत्र",
      answerLangLabel: "उत्तर और खोज भाषा (23)",
      submitBtn: "मदद खोजें",
      searchingBtn: "खोज रहे हैं...",
      quickTryLabel: "त्वरित उदाहरण:",
      quickPrompts: [
        { label: "बटन लगाना", q: "मैं एक हाथ से शर्ट के बटन नहीं लगा सकता", cat: "home" },
        { label: "एटीएम उपयोग", q: "मुझे बैंक एटीएम इस्तेमाल करने में मदद चाहिए", cat: "bank" },
        { label: "बस में चढ़ना", q: "बस में चढ़ने के लिए मदद कैसे माँगें", cat: "outside" },
        { label: "परीक्षा में समय", q: "परीक्षा में अतिरिक्त समय या लेखक चाहिए", cat: "study" }
      ],
      validationMin: "कृपया खोजने के लिए कम से कम 2 अक्षर लिखें।"
    },
    categories: {
      "": "सभी क्षेत्र",
      home: "घर",
      outside: "बाहर",
      bank: "बैंक और अस्पताल",
      study: "पढ़ाई और काम"
    },
    stats: {
      guidesLabel: "सहायक गाइड",
      guidesSub: "सभी गाइड देखें",
      langsLabel: "समर्थित भाषाएँ",
      langsSub: "अंग्रेज़ी + 22 भारतीय भाषाएँ",
      areasLabel: "दैनिक जीवन क्षेत्र",
      areasSub: "क्षेत्र चुनें",
      sosLabel: "आपातकालीन हेल्पलाइन",
      sosSub: "कभी भी 112 पर कॉल करें"
    },
    workspace: {
      title: "सहायता मार्गदर्शन केंद्र",
      tabs: {
        search: "खोज परिणाम",
        browse: "सभी गाइड",
        saved: "सहेजे गए गाइड"
      },
      langControlLabel: "भाषा",
      fallbackLangNotice: (langName) =>
        `पूर्व-लिखित गाइड अंग्रेज़ी में दिखाया जा रहा है (${langName} अनुवाद अभी उपलब्ध नहीं है)।`,
      filterAll: "सभी",
      searchingStatus: "सबसे उपयुक्त गाइड खोज रहे हैं...",
      resultsFound: (n) => `${n} उपयुक्त गाइड मिले`,
      noMatch:
        "इन शब्दों के लिए सटीक परिणाम नहीं मिला। कृपया आसान शब्द लिखें या नीचे सभी गाइड देखें।",
      searchError: "अभी खोज पूरी नहीं हो सकी। कृपया दोबारा प्रयास करें।",
      emptySearchPrompt:
        "ऊपर अपनी समस्या लिखें या किसी त्वरित उदाहरण को चुनें ताकि कदम, उपकरण और संवाद कार्ड देख सकें।",
      emptySaved:
        "अभी कोई गाइड सहेजा नहीं गया है। किसी भी गाइड पर 'सहेजें' दबाएँ ताकि वह यहाँ उपलब्ध रहे।",
      matchScore: (pct) => `${pct}% मिलान`,
      stepsLabel: "व्यावहारिक कदम",
      aidsLabel: "सहायक उपकरण",
      sayLabel: "दूसरों को दिखाने के लिए तैयार वाक्य",
      copyPhrase: "वाक्य कॉपी करें",
      copied: "कॉपी हो गया",
      readAloud: "सुनें",
      stopReading: "रोकें",
      saveGuide: "सहेजें",
      savedGuide: "सहेजा गया",
      sourceNote: "स्रोत:",
      draftNote: "प्रारंभिक मार्गदर्शन — आवश्यकता होने पर चिकित्सक या थेरेपिस्ट से पुष्टि करें।",
      verifiedNote: "विशेषज्ञ द्वारा जाँचा गया।",
      sourceFilter: "डेटा स्रोत",
      moreSources: (n) => `${n} और`,
      lessSources: "कम करें"
    },
    analytics: {
      eyebrow: "डेटा और बहुभाषी कवरेज",
      title: "कवरेज और 23-भाषा समर्थन",
      chartTitle: "क्षेत्र के अनुसार गाइड",
      chartCenterLabel: "गाइड",
      chartHint: "गाइड फ़िल्टर करने के लिए किसी भी हिस्से पर क्लिक करें",
      readinessTitle: "भाषा और एम्बेडिंग स्थिति",
      readinessItems: [
        { key: "ai23", label: "परम 2 बहुभाषी खोज भाषाएँ", status: "अंग्रेज़ी + 22 भारतीय भाषाएँ", pct: 100, tone: "green" },
        { key: "base3", label: "सहेजे गए गाइड की भाषाएँ (EN · HI · MR)", status: "100% अनुक्रमित", pct: 100, tone: "green" }
      ],
      languagesMatrixTitle: "23 समर्थित भाषाओं में से कोई भी चुनें",
      expertReviewLabel: "विशेषज्ञ सत्यापन प्रगति",
      expertStatusPending: (checked, total) => `${total} में से ${checked} सत्यापित · विशेषज्ञ समीक्षा जारी`
    },
    services: {
      eyebrow: "त्वरित पहुँच",
      title: "प्रमुख सहायता क्षेत्र",
      subtitle: "संबंधित कदम और तैयार संवाद कार्ड देखने के लिए कोई भी दैनिक स्थिति चुनें।",
      items: [
        {
          id: "home-care",
          cat: "home",
          query: "",
          title: "घर और स्वयं की देखभाल",
          desc: "एक हाथ से कपड़े पहनना, सुरक्षित स्नान, रसोई उपकरण और दैनिक काम।"
        },
        {
          id: "outside-transit",
          cat: "outside",
          query: "",
          title: "बाहर और परिवहन",
          desc: "बस में चढ़ना, सड़क पार करना, भीड़ और सुलभ सार्वजनिक स्थान।"
        },
        {
          id: "banking-atm",
          cat: "bank",
          query: "एटीएम बैंक खाता हस्ताक्षर",
          title: "बैंक और एटीएम",
          desc: "सुलभ काउंटर, ऑडियो एटीएम, हस्ताक्षर सहायता और शाखा मदद।"
        },
        {
          id: "hospital-health",
          cat: "bank",
          query: "अस्पताल डॉक्टर दवा पर्ची",
          title: "अस्पताल और क्लिनिक",
          desc: "प्राथमिकता कतार, दवा की स्पष्ट जानकारी और जांच सहायता।"
        },
        {
          id: "study-exams",
          cat: "study",
          query: "परीक्षा लेखक पुस्तकालय नोट्स",
          title: "पढ़ाई और परीक्षा",
          desc: "लेखक (स्क्राइब) सुविधा, अतिरिक्त समय, पुस्तकालय और अध्ययन उपकरण।"
        },
        {
          id: "work-skills",
          cat: "study",
          query: "नौकरी कार्यस्थल कौशल प्रशिक्षण",
          title: "कार्यस्थल और कौशल",
          desc: "कार्यस्थल में सुलभ बदलाव, कौशल केंद्र और सहायक तकनीक।"
        }
      ]
    },
    emergency: {
      floatingLabel: "आपातकाल 112",
      title: "त्वरित आपातकालीन सहायता",
      subtitle: "भारत की एकीकृत आपातकालीन सेवा 112 पर कॉल करें या पास के व्यक्ति को संदेश कार्ड दिखाएँ।",
      callNow: "अभी 112 पर कॉल करें",
      helplineLabel: "मानसिक स्वास्थ्य एवं दिव्यांगजन सहायता (किरण):",
      helplineNumber: "1800-599-0019",
      phrasesTitle: "आपातकाल में दिखाने योग्य वाक्य",
      phrases: [
        {
          lang: "hi",
          label: "हिन्दी",
          text: "मैं दिव्यांग हूँ और मुझे तुरंत मदद चाहिए। कृपया मेरे साथ रुकें या 112 पर कॉल करें।"
        },
        {
          lang: "en",
          label: "English",
          text: "I have a disability and need urgent help. Please stay with me or call 112."
        },
        {
          lang: "mr",
          label: "मराठी",
          text: "मला दिव्यांगत्व आहे आणि तातडीची मदत हवी आहे. कृपया माझ्यासोबत थांबा किंवा 112 वर कॉल करा."
        }
      ]
    },
    footer: {
      tagline:
        "गरिमा, स्पष्टता और बहुभाषी सुलभता के लिए तैयार दैनिक सहायता पोर्टल — अंग्रेज़ी, हिन्दी और मराठी में।",
      quickLinksTitle: "जीवन क्षेत्र",
      helplinesTitle: "सहायता व हेल्पलाइन",
      helplines: [
        "आपातकालीन सेवा: 112 (24/7)",
        "किरण हेल्पलाइन: 1800-599-0019",
        "ब्राउज़र में ऑफ़लाइन सहेजे गए गाइड"
      ],
      notesTitle: "पोर्टल के बारे में",
      notesBody:
        "सभी गाइड स्थानीय रूप से सुरक्षित हैं और बहुभाषी खोज द्वारा दिखाए जाते हैं। चिकित्सीय सलाह के लिए विशेषज्ञ से परामर्श करें।",
      copyright: "साथी सहायता पोर्टल · समावेशी दैनिक जीवन के लिए निर्मित।"
    }
  }
};
