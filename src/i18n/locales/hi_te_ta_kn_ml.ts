import { TranslationDictionary } from '../types';

export const hi: TranslationDictionary = {
  code: 'hi',
  nativeName: 'हिन्दी',
  englishName: 'Hindi',
  brandName: 'CareBridge AI',
  languageLabel: 'भाषा',
  searchLanguage: '26 भाषाएँ खोजें…',
  pauseAnimation: 'एनिमेशन रोकें',
  resumeAnimation: 'एनिमेशन चलाएँ',
  backToHome: 'होम',
  safetyBadge: 'केवल व्यवस्था और स्पष्टता — चिकित्सा सलाह नहीं',
  safetyShort: 'हर खुराक मूल अस्पताल कागज़ या डॉक्टर से मिलाएँ।',
  home: {
    sentence: 'उलझन भरे अस्पताल कागज़ों को सरल दैनिक चरणों में बदलें',
    cta: 'देखभाल योजना खोलें',
    caption: 'घर पर ठीक होने के लिए सरल दृश्य सहारा',
  },
  aboutLabel: 'इस सुविधा के बारे में',
  patientChip: 'नमूना योजना · रमेश नायर (घर पर दिन 3)',
  features: {
    reader: {
      navLabel: 'सारांश पढ़ें',
      title: 'डिस्चार्ज सारांश पढ़ें',
      aboutTwoSentences:
        'अस्पताल नोट्स को सरल सूची में बदलता है। नोट अपलोड या पेस्ट करें, जांचें और सहेजें।',
    },
    medicines: {
      navLabel: 'दवाई समय',
      title: 'दवाई का समय',
      aboutTwoSentences:
        'दवाओं को सुबह, दोपहर और रात में बाँटता है। हर खुराक के बाद "ली गई" दबाएँ।',
    },
    checkups: {
      navLabel: 'चेतावनी व जांचें',
      title: 'चेतावनी संकेत व जांचें',
      aboutTwoSentences:
        'तुरंत डॉक्टर को बुलाने के संकेत और आगामी विज़िट दिखाता है। पूरी हुई जांचें चिह्नित करें।',
    },
    family: {
      navLabel: 'परिवार को भेजें',
      title: 'परिवार के साथ साझा करें',
      aboutTwoSentences:
        'आज की प्रगति का छोटा पारिवारिक सारांश बनाता है। संदेश भेजने को "अपडेट कॉपी करें" दबाएँ।',
    },
    ask: {
      navLabel: 'सवाल पूछें',
      title: 'सरल शब्द पूछें',
      aboutTwoSentences:
        'अस्पताल शब्दों को दो छोटे बिंदुओं में समझाता है। कोई भी शब्द चुनें या टाइप करें।',
    },
  },
  reader: {
    uploadBtn: 'फ़ाइल अपलोड करें',
    pastePlaceholder: 'अस्पताल कागज़ की एक पंक्ति पेस्ट करें…',
    simplifyBtn: 'सरल बनाएँ',
    viewOriginalBtn: 'मूल कागज़ देखें',
    hideOriginalBtn: 'मूल कागज़ छिपाएँ',
    originalSample:
      'नमूना नोट:\n• क्लोपिडोग्रेल 75mg नाश्ते के बाद\n• एस्पिरिन 75mg दोपहर भोजन के बाद\n• एटोरवास्टेटिन 40mg रात सोने से पहले\n• मेटोप्रोलोल 25mg सुबह (पल्स जांचें — डॉक्टर से पूछें)\n• 15 दिसं से पहले खाली पेट ब्लड टेस्ट',
    unclearTag: 'डॉक्टर से पुष्टि करें',
    confirmCheck: 'मैंने इसे अपने मूल अस्पताल कागज़ों से मिला लिया है',
    saveBtn: 'दवाई समय में सहेजें',
    savedToast: 'दवाई सूची में सहेजा गया!',
    addedTag: 'जोड़ा गया',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'एस्पिरिन 75 mg',
        shortRule: 'दोपहर भोजन बाद 1 गोली · रक्त प्रवाह सुचारू',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'मेटोप्रोलोल 25 mg',
        shortRule: 'सुबह 1 गोली · लेने से पहले पल्स जांचें',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'सुबह',
    afternoon: 'दोपहर',
    night: 'रात',
    takenCountLabel: 'आज ली गईं',
    markTaken: 'ली गई लिखें',
    takenTag: 'ली गई',
    doctorCheckTag: 'खुराक जाँचें',
    noneLabel: 'यहाँ कोई दवाई नहीं',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'क्लोपिडोग्रेल 75 mg',
        shortRule: 'नाश्ते के बाद · स्टेंट की रक्षा',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'एटोरवास्टेटिन 40 mg',
        shortRule: 'सोने से पहले · कोलेस्ट्रॉल कम करे',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'डॉक्टर को कॉल करें',
    normalTag: 'सामान्य रिकवरी',
    callDoctorTitle: 'तुरंत डॉक्टर को बुलाएँ',
    normalTitle: 'सामान्य सुधार संकेत',
    warningSigns: [
      'आराम में सीने में जकड़न या दर्द',
      'अचानक सांस फूलना या तेज चक्कर',
      'कलाई से खून आना, सूजन या बुखार',
    ],
    normalSigns: [
      'पहले सप्ताह हल्की थकान रहना',
      'कलाई का हल्का निशान धीरे-धीरे कम होना',
    ],
    upcomingTitle: 'आगामी जांचें',
    markDone: 'पूर्ण',
    doneTag: 'पूर्ण हुआ',
    items: [
      {
        id: 'c-1',
        title: 'खाली पेट ब्लड टेस्ट',
        whenLabel: 'कल · सुबह 7:30',
        prepTip: '12 घंटे पहले केवल सादा पानी',
        done: false,
      },
      {
        id: 'c-2',
        title: 'हृदय क्लिनिक विज़िट',
        whenLabel: '15 दिसं · सुबह 10:30',
        prepTip: 'ब्लड रिपोर्ट और फ़ाइल ले जाएँ',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'रोगी',
    caregiverLabel: 'परिवार के सदस्य',
    takenLabel: 'ली गई दवाइयाँ',
    nextVisitLabel: 'अगली जांच',
    copyBtn: 'परिवार अपडेट कॉपी करें',
    copiedTag: 'कॉपी हो गया!',
    shareHeader: 'CareBridge अपडेट — रमेश नायर',
  },
  ask: {
    placeholder: 'अस्पताल शब्द लिखें (जैसे OD, खाली पेट)…',
    tapPrompt: '2 छोटे बिंदुओं में अर्थ जानने को टैप करें:',
    fallbackBullets: [
      'त्वरित सूची में नहीं मिला।',
      'अपने डॉक्टर या फार्मासिस्ट से पूछें।',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = दिन में एक बार, BD = दो बार।',
          'HS = रात को सोने से पहले।',
        ],
      },
      {
        id: 'g2',
        term: 'खाली पेट',
        bullets: [
          '12 घंटे तक भोजन, दूध या चाय नहीं।',
          'जांच से पहले सादा पानी पी सकते हैं।',
        ],
      },
      {
        id: 'g3',
        term: 'खून पतला दवा',
        bullets: [
          'हृदय स्टेंट में थक्का जमने से रोकती है।',
          'डॉक्टर से पूछे बिना कभी न छोड़ें।',
        ],
      },
      {
        id: 'g4',
        term: 'पल्स जांचें',
        bullets: [
          'कुछ दवाइयाँ धड़कन धीमी करती हैं।',
          'क्लिनिक से अपनी सुरक्षित संख्या पूछें।',
        ],
      },
    ],
  },
};

export const te: TranslationDictionary = {
  code: 'te',
  nativeName: 'తెలుగు',
  englishName: 'Telugu',
  brandName: 'CareBridge AI',
  languageLabel: 'భాష',
  searchLanguage: '26 భాషల్లో వెతకండి…',
  pauseAnimation: 'యానిమేషన్ ఆపండి',
  resumeAnimation: 'యానిమేషన్ నడపండి',
  backToHome: 'హోమ్',
  safetyBadge: 'నిర్వహణ & స్పష్టత మాత్రమే — వైద్య సలహా కాదు',
  safetyShort: 'ప్రతి మోతాదును అసలు కాగితం లేదా డాక్టర్‌తో సరిచూడండి.',
  home: {
    sentence: 'గందరగోళ ఆసుపత్రి కాగితాలను సులభ రోజువారీ దశలుగా మార్చండి',
    cta: 'కేర్ ప్లాన్ తెరవండి',
    caption: 'ఇంట్లో కోలుకోవడానికి సులభ దృశ్య సహాయం',
  },
  aboutLabel: 'ఈ ఫీచర్ గురించి',
  patientChip: 'నమూనా ప్లాన్ · రమేష్ నాయర్ (ఇంట్లో 3వ రోజు)',
  features: {
    reader: {
      navLabel: 'సారాంశం చదవండి',
      title: 'డిశ్చార్జ్ సారాంశం చదవండి',
      aboutTwoSentences:
        'ఆసుపత్రి నోట్స్‌ను సులభ చెక్‌లిస్ట్‌గా మారుస్తుంది. అప్‌లోడ్ లేదా పేస్ట్ చేసి, సరిచూసి సేవ్ చేయండి.',
    },
    medicines: {
      navLabel: 'మందుల సమయం',
      title: 'మందుల పట్టిక',
      aboutTwoSentences:
        'మాత్రలను ఉదయం, మధ్యాహ్నం, రాత్రి కార్డులుగా చూపుతుంది. వేసుకున్నాక "వేసుకున్నాను" నొక్కండి.',
    },
    checkups: {
      navLabel: 'హెచ్చరికలు & చెకప్‌లు',
      title: 'హెచ్చరిక సంకేతాలు & చెకప్‌లు',
      aboutTwoSentences:
        'ముఖ్యమైన లక్షణాలు మరియు రాబోయే విజిట్లను చూపుతుంది. పూర్తయిన వాటిని టిక్ చేయండి.',
    },
    family: {
      navLabel: 'కుటుంబ షేర్',
      title: 'కుటుంబంతో పంచుకోండి',
      aboutTwoSentences:
        'ఈరోజు స్థితిని ఒక చిన్న సారాంశంగా చూపుతుంది. పంపడానికి "అప్‌డేట్ కాపీ చేయండి" నొక్కండి.',
    },
    ask: {
      navLabel: 'సందేహం అడగండి',
      title: 'సందేహం అడగండి',
      aboutTwoSentences:
        'ఆసుపత్రి పదాలను రెండు చిన్న పాయింట్లలో వివరిస్తుంది. పదాన్ని ఎంచుకోండి లేదా టైప్ చేయండి.',
    },
  },
  reader: {
    uploadBtn: 'ఫైల్ అప్‌లోడ్',
    pastePlaceholder: 'ఆసుపత్రి కాగితంలోని వాక్యాన్ని పేస్ట్ చేయండి…',
    simplifyBtn: 'సరళీకరించండి',
    viewOriginalBtn: 'అసలు కాగితం చూడండి',
    hideOriginalBtn: 'అసలు కాగితం దాచండి',
    originalSample:
      'నమూనా నోట్:\n• క్లోపిడోగ్రెల్ 75mg ఉదయం టిఫిన్ తర్వాత\n• ఆస్పిరిన్ 75mg మధ్యాహ్నం భోజనం తర్వాత\n• అటోర్వాస్టాటిన్ 40mg రాత్రి పడుకునే ముందు\n• మెటోప్రోలాల్ 25mg ఉదయం (పల్స్ చూడండి — డాక్టర్‌ను అడగండి)\n• డిసెం 15 ముందు పరగడుపున రక్త పరీక్ష',
    unclearTag: 'డాక్టర్‌తో నిర్ధారించండి',
    confirmCheck: 'నేను దీన్ని నా అసలు ఆసుపత్రి కాగితాలతో సరిచూశాను',
    saveBtn: 'మందుల పట్టికలో సేవ్ చేయండి',
    savedToast: 'మందుల పట్టికలో సేవ్ అయింది!',
    addedTag: 'చేర్చబడింది',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'ఆస్పిరిన్ 75 mg',
        shortRule: 'మధ్యాహ్నం భోజనం తర్వాత 1 · రక్తప్రవాహం సాఫీగా',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'మెటోప్రోలాల్ 25 mg',
        shortRule: 'ఉదయం 1 · వేసుకునే ముందు పల్స్ చూడండి',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'ఉదయం',
    afternoon: 'మధ్యాహ్నం',
    night: 'రాత్రి',
    takenCountLabel: 'ఈరోజు వేసుకున్నవి',
    markTaken: 'వేసుకున్నాను',
    takenTag: 'వేసుకున్నారు',
    doctorCheckTag: 'మోతాదు అడగండి',
    noneLabel: 'ఇక్కడ మందులు లేవు',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'క్లోపిడోగ్రెల్ 75 mg',
        shortRule: 'టిఫిన్ తర్వాత · స్టెంట్ రక్షణకు',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'అటోర్వాస్టాటిన్ 40 mg',
        shortRule: 'రాత్రి నిద్రకు ముందు · కొలెస్ట్రాల్ తగ్గిస్తుంది',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'డాక్టర్‌కు కాల్ చేయండి',
    normalTag: 'సాధారణ కోలుకోవడం',
    callDoctorTitle: 'వెంటనే డాక్టర్‌కు ఫోన్ చేయండి',
    normalTitle: 'సాధారణ మార్పులు',
    warningSigns: [
      'విశ్రాంతిలో ఛాతీ బిగుతు లేదా నొప్పి',
      'అకస్మాత్తుగా శ్వాస ఇబ్బంది లేదా తలతిరగడం',
      'మణికట్టు వద్ద రక్తస్రావం, వాపు లేదా జ్వరం',
    ],
    normalSigns: [
      'మొదటి వారం కొద్దిగా అలసట ఉండటం',
      'మణికట్టు మచ్చ మెల్లగా తగ్గడం',
    ],
    upcomingTitle: 'రాబోయే చెకప్‌లు',
    markDone: 'పూర్తి',
    doneTag: 'పూర్తయింది',
    items: [
      {
        id: 'c-1',
        title: 'పరగడుపున రక్త పరీక్ష',
        whenLabel: 'రేపు · ఉదయం 7:30',
        prepTip: '12 గంటల ముందు నీరు మాత్రమే',
        done: false,
      },
      {
        id: 'c-2',
        title: 'హార్ట్ క్లినిక్ చెకప్',
        whenLabel: '15 డిసెం · ఉదయం 10:30',
        prepTip: 'రిపోర్ట్ మరియు ఫైల్ తీసుకువెళ్ళండి',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'రోగి',
    caregiverLabel: 'కుటుంబ సభ్యులు',
    takenLabel: 'వేసుకున్న మందులు',
    nextVisitLabel: 'తదుపరి చెకప్',
    copyBtn: 'అప్‌డేట్ కాపీ చేయండి',
    copiedTag: 'కాపీ అయింది!',
    shareHeader: 'CareBridge అప్‌డేట్ — రమేష్ నాయర్',
  },
  ask: {
    placeholder: 'పదాన్ని టైప్ చేయండి (ఉదా: OD, పరగడుపు)…',
    tapPrompt: '2 చిన్న పాయింట్లలో తెలుసుకోవడానికి నొక్కండి:',
    fallbackBullets: [
      'త్వరిత జాబితాలో దొరకలేదు.',
      'దయచేసి డాక్టర్ లేదా ఫార్మసిస్ట్‌ను అడగండి.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = రోజుకు 1 సారి, BD = 2 సార్లు.',
          'HS = రాత్రి పడుకునే ముందు.',
        ],
      },
      {
        id: 'g2',
        term: 'పరగడుపు పరీక్ష',
        bullets: [
          '12 గంటలు ఆహారం, పాలు లేదా టీ వద్దు.',
          'మంచినీరు మాత్రమే త్రాగవచ్చు.',
        ],
      },
      {
        id: 'g3',
        term: 'రక్తం పలుచబడే మందు',
        bullets: [
          'గుండె స్టెంట్‌లో గడ్డకట్టకుండా ఆపుతుంది.',
          'డాక్టర్‌ను అడగకుండా ఆపవద్దు.',
        ],
      },
      {
        id: 'g4',
        term: 'పల్స్ చూడండి',
        bullets: [
          'కొన్ని మందులు గుండె వేగాన్ని తగ్గిస్తాయి.',
          'క్లినిక్‌ను మీ సురక్షిత సంఖ్య అడగండి.',
        ],
      },
    ],
  },
};

export const ta: TranslationDictionary = {
  code: 'ta',
  nativeName: 'தமிழ்',
  englishName: 'Tamil',
  brandName: 'CareBridge AI',
  languageLabel: 'மொழி',
  searchLanguage: '26 மொழிகளில் தேடு…',
  pauseAnimation: 'இயக்கத்தை நிறுத்து',
  resumeAnimation: 'இயக்கத்தை இயக்கு',
  backToHome: 'முகப்பு',
  safetyBadge: 'ஒழுங்கமைப்பு மற்றும் தெளிவு மட்டுமே — மருத்துவ ஆலோசனை அல்ல',
  safetyShort: 'ஒவ்வொரு அளவையும் அசல் தாள் அல்லது மருத்துவருடன் சரிபார்க்கவும்.',
  home: {
    sentence: 'குழப்பமான மருத்துவமனை தாள்களை தெளிவான தினசரி படிகளாக மாற்றவும்',
    cta: 'திட்டத்திற்குச் செல்லவும்',
    caption: 'வீட்டில் குணமடைய எளிய காட்சி உதவி',
  },
  aboutLabel: 'இந்தப் பகுதி',
  patientChip: 'மாதிரி · ரமேஷ் நாயர் (வீட்டில் நாள் 3)',
  features: {
    reader: {
      navLabel: 'சுருக்கம் படி',
      title: 'டிஸ்சார்ஜ் சுருக்கம் படி',
      aboutTwoSentences:
        'மருத்துவக் குறிப்புகளை எளிய பட்டியலாக்குகிறது. பதிவேற்றி, சரிபார்த்து சேமிக்கவும்.',
    },
    medicines: {
      navLabel: 'மருந்து நேரம்',
      title: 'மருந்து அட்டவணை',
      aboutTwoSentences:
        'மாத்திரைகளை காலை, மதியம், இரவு என பிரிக்கிறது. எடுத்த பின் "எடுத்துக்கொண்டேன்" தட்டவும்.',
    },
    checkups: {
      navLabel: 'அறிகுறி & பரிசோதனை',
      title: 'எச்சரிக்கை & பரிசோதனைகள்',
      aboutTwoSentences:
        'முக்கிய அறிகுறிகளையும் அடுத்த சந்திப்புகளையும் காட்டுகிறது. முடிந்ததை குறிக்கவும்.',
    },
    family: {
      navLabel: 'குடும்பப் பகிர்வு',
      title: 'குடும்பப் பகிர்வு',
      aboutTwoSentences:
        'இன்றைய நிலையை சுருக்கமாகக் காட்டுகிறது. அனுப்ப "நகலெடு" பொத்தானை அழுத்தவும்.',
    },
    ask: {
      navLabel: 'கேள்வி கேள்',
      title: 'கேள்வி கேளுங்கள்',
      aboutTwoSentences:
        'மருத்துவ வார்த்தைகளை 2 சிறிய குறிப்புகளில் விளக்குகிறது. சொல்லைத் தட்டவும்.',
    },
  },
  reader: {
    uploadBtn: 'கோப்பு பதிவேற்று',
    pastePlaceholder: 'மருத்துவமனை வரியை ஒட்டவும்…',
    simplifyBtn: 'எளிதாக்கு',
    viewOriginalBtn: 'அசல் தாளைப் பார்',
    hideOriginalBtn: 'அசல் தாளை மறை',
    originalSample:
      'மாதிரி குறிப்பு:\n• Clopidogrel 75mg காலை உணவுக்குப் பின்\n• Aspirin 75mg மதிய உணவுக்குப் பின்\n• Atorvastatin 40mg இரவு தூங்கும் முன்\n• Metoprolol 25mg காலை (நாடி பார்க்கவும் — மருத்துவரிடம் கேள்)\n• டிச 15 முன் வெறும் வயிறு இரத்தப் பரிசோதனை',
    unclearTag: 'மருத்துவரிடம் கேள்',
    confirmCheck: 'இதை என் அசல் மருத்துவமனை தாள்களுடன் சரிபார்த்துவிட்டேன்',
    saveBtn: 'மருந்து அட்டவணையில் சேமி',
    savedToast: 'அட்டவணையில் சேமிக்கப்பட்டது!',
    addedTag: 'சேர்க்கப்பட்டது',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'மதியம் 1 மாத்திரை · இரத்த ஓட்டம் சீராக',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'காலை 1 மாத்திரை · நாடித்துடிப்பு பார்க்கவும்',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'காலை',
    afternoon: 'மதியம்',
    night: 'இரவு',
    takenCountLabel: 'இன்று எடுத்தது',
    markTaken: 'எடுத்துக்கொண்டேன்',
    takenTag: 'எடுக்கப்பட்டது',
    doctorCheckTag: 'அளவைக் கேள்',
    noneLabel: 'இங்கு மருந்து இல்லை',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'காலை உணவு பின் · ஸ்டென்ட் பாதுகாப்பு',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'தூங்கும் முன் · கொலஸ்ட்ரால் குறைக்கும்',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'மருத்துவரை அழை',
    normalTag: 'சாதாரண குணமடைதல்',
    callDoctorTitle: 'உடனே மருத்துவரை அழைக்கவும்',
    normalTitle: 'சாதாரண குணமடையும் அறிகுறி',
    warningSigns: [
      'ஓய்வில் மார்பு இறுக்கம் அல்லது வலி',
      'திடீர் மூச்சுத் திணறல் அல்லது மயக்கம்',
      'மணிக்கட்டில் இரத்தம், வீக்கம் அல்லது காய்ச்சல்',
    ],
    normalSigns: [
      'முதல் வாரத்தில் லேசான சோர்வு',
      'சிறிய தழும்பு மெதுவாக மறைதல்',
    ],
    upcomingTitle: 'வரவிருக்கும் சந்திப்புகள்',
    markDone: 'முடிந்தது',
    doneTag: 'முடிந்தது',
    items: [
      {
        id: 'c-1',
        title: 'வெறும் வயிறு இரத்தப் பரிசோதனை',
        whenLabel: 'நாளை · காலை 7:30',
        prepTip: '12 மணி நேரம் தண்ணீர் மட்டும்',
        done: false,
      },
      {
        id: 'c-2',
        title: 'இதய மருத்துவச் சந்திப்பு',
        whenLabel: '15 டிச · காலை 10:30',
        prepTip: 'அறிக்கை மற்றும் கோப்பு எடுத்துச் செல்',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'நோயாளி',
    caregiverLabel: 'குடும்பத்தினர்',
    takenLabel: 'எடுத்த மருந்துகள்',
    nextVisitLabel: 'அடுத்த சந்திப்பு',
    copyBtn: 'குடும்ப செய்தி நகலெடு',
    copiedTag: 'நகலெடுக்கப்பட்டது!',
    shareHeader: 'CareBridge தகவல் — ரமேஷ் நாயர்',
  },
  ask: {
    placeholder: 'மருத்துவ வார்த்தை எழுது (எ.கா. OD)…',
    tapPrompt: '2 சிறிய குறிப்புகளுக்கு தட்டவும்:',
    fallbackBullets: [
      'விரைவு பட்டியலில் இல்லை.',
      'உங்கள் மருத்துவர் அல்லது மருந்தாளரிடம் கேளுங்கள்.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = தினம் 1 முறை, BD = 2 முறை.',
          'HS = இரவு தூங்கும் முன்.',
        ],
      },
      {
        id: 'g2',
        term: 'வெறும் வயிறு',
        bullets: [
          '12 மணி நேரம் உணவு, பால், தேநீர் கூடாது.',
          'தண்ணீர் மட்டும் குடிக்கலாம்.',
        ],
      },
      {
        id: 'g3',
        term: 'இரத்த நீர்த்தி',
        bullets: [
          'இதய ஸ்டென்ட்டில் உறைதலைத் தடுக்கும்.',
          'மருத்துவர் இன்றி நிறுத்தாதீர்கள்.',
        ],
      },
      {
        id: 'g4',
        term: 'நாடித்துடிப்பு',
        bullets: [
          'சில மாத்திரைகள் துடிப்பைக் குறைக்கும்.',
          'பாதுகாப்பான எண்ணை மருத்துவரிடம் கேள்.',
        ],
      },
    ],
  },
};

export const kn: TranslationDictionary = {
  code: 'kn',
  nativeName: 'ಕನ್ನಡ',
  englishName: 'Kannada',
  brandName: 'CareBridge AI',
  languageLabel: 'ಭಾಷೆ',
  searchLanguage: '26 ಭಾಷೆಗಳಲ್ಲಿ ಹುಡುಕಿ…',
  pauseAnimation: 'ಅನಿಮೇಷನ್ ನಿಲ್ಲಿಸಿ',
  resumeAnimation: 'ಅನಿಮೇಷನ್ ಚಾಲನೆ',
  backToHome: 'ಮುಖಪುಟ',
  safetyBadge: 'ಸಂಘಟನೆ ಮತ್ತು ಸ್ಪಷ್ಟತೆಗಾಗಿ ಮಾತ್ರ — ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ',
  safetyShort: 'ಪ್ರತಿ ಪ್ರಮಾಣವನ್ನು ಮೂಲ ಪತ್ರ ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿ.',
  home: {
    sentence: 'ಗೊಂದಲಮಯ ಆಸ್ಪತ್ರೆ ಪತ್ರಗಳನ್ನು ಸರಳ ದೈನಂದಿನ ಹಂತಗಳಾಗಿ ಬದಲಿಸಿ',
    cta: 'ಆರೈಕೆ ಯೋಜನೆ ತೆರೆಯಿರಿ',
    caption: 'ಮನೆಯಲ್ಲಿ ಚೇತರಿಕೆಗೆ ಸರಳ ದೃಶ್ಯ ಬೆಂಬಲ',
  },
  aboutLabel: 'ಈ ವೈಶಿಷ್ಟ್ಯದ ಬಗ್ಗೆ',
  patientChip: 'ಮಾದರಿ · ರಮೇಶ್ ನಾಯರ್ (ಮನೆಯಲ್ಲಿ ದಿನ 3)',
  features: {
    reader: {
      navLabel: 'ಸಾರಾಂಶ ಓದಿ',
      title: 'ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ ಓದಿ',
      aboutTwoSentences:
        'ಆಸ್ಪತ್ರೆ ಟಿಪ್ಪಣಿಗಳನ್ನು ಸರಳ ಪಟ್ಟಿಯನ್ನಾಗಿ ಮಾಡುತ್ತದೆ. ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಉಳಿಸಿ.',
    },
    medicines: {
      navLabel: 'ಔಷಧಿ ವೇಳಾಪಟ್ಟಿ',
      title: 'ಔಷಧಿ ವೇಳಾಪಟ್ಟಿ',
      aboutTwoSentences:
        'ಮಾತ್ರೆಗಳನ್ನು ಬೆಳಿಗ್ಗೆ, ಮಧ್ಯಾಹ್ನ, ರಾತ್ರಿ ಎಂದು ವಿಭಜಿಸುತ್ತದೆ. ತೆಗೆದುಕೊಂಡ ನಂತರ ಒತ್ತಿರಿ.',
    },
    checkups: {
      navLabel: 'ಎಚ್ಚರಿಕೆ & ತಪಾಸಣೆ',
      title: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು & ತಪಾಸಣೆ',
      aboutTwoSentences:
        'ತುರ್ತು ಚಿಹ್ನೆಗಳು ಮತ್ತು ಮುಂದಿನ ಭೇಟಿಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಮುಗಿದವುಗಳನ್ನು ಗುರುತಿಸಿ.',
    },
    family: {
      navLabel: 'ಕುಟುಂಬ ಹಂಚಿಕೆ',
      title: 'ಕುಟುಂಬದೊಂದಿಗೆ ಹಂಚಿ',
      aboutTwoSentences:
        'ಇಂದಿನ ಪ್ರಗತಿಯನ್ನು ಸಣ್ಣ ಸಾರಾಂಶವಾಗಿ ತೋರಿಸುತ್ತದೆ. ಹಂಚಲು "ಕಾಪಿ ಮಾಡಿ" ಒತ್ತಿರಿ.',
    },
    ask: {
      navLabel: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
      title: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
      aboutTwoSentences:
        'ವೈದ್ಯಕೀಯ ಪದಗಳನ್ನು 2 ಚಿಕ್ಕ ಅಂಶಗಳಲ್ಲಿ ವಿವರಿಸುತ್ತದೆ. ಪದವನ್ನು ಒತ್ತಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
    },
  },
  reader: {
    uploadBtn: 'ಫೈಲ್ ಅಪ್‌ಲೋಡ್',
    pastePlaceholder: 'ಆಸ್ಪತ್ರೆ ಟಿಪ್ಪಣಿಯ ಸಾಲನ್ನು ಅಂಟಿಸಿ…',
    simplifyBtn: 'ಸರಳಗೊಳಿಸಿ',
    viewOriginalBtn: 'ಮೂಲ ಪತ್ರ ನೋಡಿ',
    hideOriginalBtn: 'ಮೂಲ ಪತ್ರ ಮರೆಮಾಡಿ',
    originalSample:
      'ಮಾದರಿ ಟಿಪ್ಪಣಿ:\n• Clopidogrel 75mg ಬೆಳಿಗ್ಗೆ ತಿಂಡಿ ನಂತರ\n• Aspirin 75mg ಮಧ್ಯಾಹ್ನ ಊಟ ನಂತರ\n• Atorvastatin 40mg ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ\n• Metoprolol 25mg ಬೆಳಿಗ್ಗೆ (ನಾಡಿ ಪರೀಕ್ಷಿಸಿ — ವೈದ್ಯರನ್ನು ಕೇಳಿ)\n• ಡಿ.15 ಕ್ಕೆ ಮೊದಲು ಉಪವಾಸ ರಕ್ತ ಪರೀಕ್ಷೆ',
    unclearTag: 'ವೈದ್ಯರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿ',
    confirmCheck: 'ನಾನು ಇದನ್ನು ನನ್ನ ಮೂಲ ಆಸ್ಪತ್ರೆ ಪತ್ರಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿದ್ದೇನೆ',
    saveBtn: 'ವೇಳಾಪಟ್ಟಿಯಲ್ಲಿ ಉಳಿಸಿ',
    savedToast: 'ವೇಳಾಪಟ್ಟಿಯಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ!',
    addedTag: 'ಸೇರಿಸಲಾಗಿದೆ',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'ಮಧ್ಯಾಹ್ನ 1 ಮಾತ್ರೆ · ರಕ್ತ ಹರಿವು ಸುಗಮ',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'ಬೆಳಿಗ್ಗೆ 1 ಮಾತ್ರೆ · ನಾಡಿ ಬಡಿತ ಗಮನಿಸಿ',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'ಬೆಳಿಗ್ಗೆ',
    afternoon: 'ಮಧ್ಯಾಹ್ನ',
    night: 'ರಾತ್ರಿ',
    takenCountLabel: 'ಇಂದು ತೆಗೆದುಕೊಂಡಿದ್ದು',
    markTaken: 'ತೆಗೆದುಕೊಂಡೆ',
    takenTag: 'ತೆಗೆದುಕೊಂಡಿದೆ',
    doctorCheckTag: 'ಪ್ರಮಾಣ ಕೇಳಿ',
    noneLabel: 'ಇಲ್ಲಿ ಔಷಧಿ ಇಲ್ಲ',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'ತಿಂಡಿ ನಂತರ · ಸ್ಟೆಂಟ್ ರಕ್ಷಣೆಗೆ',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'ಮಲಗುವ ಮುನ್ನ · ಕೊಲೆಸ್ಟ್ರಾಲ್ ಇಳಿಸುತ್ತದೆ',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ವೈದ್ಯರಿಗೆ ಕರೆ ಮಾಡಿ',
    normalTag: 'ಸಾಮಾನ್ಯ ಚೇತರಿಕೆ',
    callDoctorTitle: 'ತಕ್ಷಣ ವೈದ್ಯರಿಗೆ ಕರೆ ಮಾಡಿ',
    normalTitle: 'ಸಹಜ ಗುಣಮುಖ ಲಕ್ಷಣಗಳು',
    warningSigns: [
      'ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಎದೆ ಬಿಗಿತ ಅಥವಾ ನೋವು',
      'ಹಠಾತ್ ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ತಲೆಸುತ್ತು',
      'ಮಣಿಕಟ್ಟಿನ ಬಳಿ ರಕ್ತಸ್ರಾವ, ಊತ ಅಥವಾ ಜ್ವರ',
    ],
    normalSigns: [
      'ಮೊದಲ ವಾರ ಸ್ವಲ್ಪ ಆಯಾಸ',
      'ಚಿಕ್ಕ ಗಾಯದ ಕಲೆ ನಿಧಾನವಾಗಿ ಕಡಿಮೆಯಾಗುವುದು',
    ],
    upcomingTitle: 'ಮುಂದಿನ ತಪಾಸಣೆಗಳು',
    markDone: 'ಮುಗಿದಿದೆ',
    doneTag: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    items: [
      {
        id: 'c-1',
        title: 'ಉಪವಾಸ ರಕ್ತ ಪರೀಕ್ಷೆ',
        whenLabel: 'ನಾಳೆ · ಬೆಳಿಗ್ಗೆ 7:30',
        prepTip: '12 ಗಂಟೆ ಮುಂಚೆ ನೀರು ಮಾತ್ರ',
        done: false,
      },
      {
        id: 'c-2',
        title: 'ಹೃದಯ ಕ್ಲಿನಿಕ್ ಭೇಟಿ',
        whenLabel: 'ಡಿ.15 · ಬೆಳಿಗ್ಗೆ 10:30',
        prepTip: 'ವರದಿ ಮತ್ತು ಫೈಲ್ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'ರೋಗಿ',
    caregiverLabel: 'ಕುಟುಂಬ ಸದಸ್ಯರು',
    takenLabel: 'ತೆಗೆದುಕೊಂಡ ಔಷಧಿಗಳು',
    nextVisitLabel: 'ಮುಂದಿನ ಭೇಟಿ',
    copyBtn: 'ಸಾರಾಂಶ ಕಾಪಿ ಮಾಡಿ',
    copiedTag: 'ಕಾಪಿ ಆಯಿತು!',
    shareHeader: 'CareBridge ಮಾಹಿತಿ — ರಮೇಶ್ ನಾಯರ್',
  },
  ask: {
    placeholder: 'ಪದವನ್ನು ಟೈಪ್ ಮಾಡಿ (ಉದಾ: OD)…',
    tapPrompt: '2 ಚಿಕ್ಕ ಅಂಶಗಳಿಗಾಗಿ ಪದವನ್ನು ಒತ್ತಿರಿ:',
    fallbackBullets: [
      'ತ್ವರಿತ ಪಟ್ಟಿಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ.',
      'ನಿಮ್ಮ ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರನ್ನು ಕೇಳಿ.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = ದಿನಕ್ಕೆ 1 ಬಾರಿ, BD = 2 ಬಾರಿ.',
          'HS = ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ.',
        ],
      },
      {
        id: 'g2',
        term: 'ಉಪವಾಸ ಪರೀಕ್ಷೆ',
        bullets: [
          '12 ಗಂಟೆ ಆಹಾರ, ಹಾಲು, ಟೀ ಬೇಡ.',
          'ಶುದ್ಧ ನೀರು ಕುಡಿಯಬಹುದು.',
        ],
      },
      {
        id: 'g3',
        term: 'ರಕ್ತ ತೆಳುವಾಗುವ ಔಷಧಿ',
        bullets: [
          'ಹೃದಯ ಸ್ಟೆಂಟ್‌ನಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟದಂತೆ ತಡೆಯುತ್ತದೆ.',
          'ವೈದ್ಯರ ಸಲಹೆಯಿಲ್ಲದೆ ನಿಲ್ಲಿಸಬೇಡಿ.',
        ],
      },
      {
        id: 'g4',
        term: 'ನಾಡಿ ಪರೀಕ್ಷೆ',
        bullets: [
          'ಕೆಲವು ಮಾತ್ರೆಗಳು ಹೃದಯ ಬಡಿತವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತವೆ.',
          'ಸುರಕ್ಷಿತ ಸಂಖ್ಯೆಯನ್ನು ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ಕೇಳಿ.',
        ],
      },
    ],
  },
};

export const ml: TranslationDictionary = {
  code: 'ml',
  nativeName: 'മലയാളം',
  englishName: 'Malayalam',
  brandName: 'CareBridge AI',
  languageLabel: 'ഭാഷ',
  searchLanguage: '26 ഭാഷകൾ തിരയുക…',
  pauseAnimation: 'ചലനം നിർത്തുക',
  resumeAnimation: 'ചലനം തുടരുക',
  backToHome: 'ഹോം',
  safetyBadge: 'ക്രമീകരണത്തിനും വ്യക്തതയ്ക്കും മാത്രം — വൈദ്യോപദേശമല്ല',
  safetyShort: 'എല്ലാ അളവുകളും യഥാർത്ഥ രേഖയുമായോ ഡോക്ടറുമായോ ഉറപ്പാക്കുക.',
  home: {
    sentence: 'സങ്കീർണ്ണമായ ആശുപത്രി പേപ്പറുകൾ ലളിതമായ ദിനചര്യകളാക്കുക',
    cta: 'കെയർ പ്ലാൻ തുറക്കുക',
    caption: 'വീട്ടിലെ സുഖപ്രാപ്തിക്ക് ലളിതമായ ദൃശ്യ സഹായം',
  },
  aboutLabel: 'ഈ വിഭാഗത്തെക്കുറിച്ച്',
  patientChip: 'മാതൃക · രമേശ് നായർ (വീട്ടിൽ ദിവസം 3)',
  features: {
    reader: {
      navLabel: 'സംഗ്രഹം വായിക്കുക',
      title: 'ഡിസ്ചാർജ് സംഗ്രഹം വായിക്കുക',
      aboutTwoSentences:
        'ആശുപത്രി കുറിപ്പുകൾ ലളിതമായ ലിസ്റ്റാക്കുന്നു. അപ്‌ലോഡ് ചെയ്ത് പരിശോധിച്ച് സേവ് ചെയ്യുക.',
    },
    medicines: {
      navLabel: 'മരുന്ന് സമയം',
      title: 'മരുന്ന് പട്ടിക',
      aboutTwoSentences:
        'ഗുളികകൾ രാവിലെ, ഉച്ചയ്ക്ക്, രാത്രി എന്നിങ്ങനെ തിരിക്കുന്നു. കഴിച്ച ശേഷം "കഴിച്ചു" അമർത്തുക.',
    },
    checkups: {
      navLabel: 'മുന്നറിയിപ്പും ചെക്കപ്പും',
      title: 'മുന്നറിയിപ്പുകളും ചെക്കപ്പുകളും',
      aboutTwoSentences:
        'ശ്രദ്ധിക്കേണ്ട ലക്ഷണങ്ങളും അടുത്ത സന്ദർശനങ്ങളും കാണിക്കുന്നു. പൂർത്തിയായവ അടയാളപ്പെടുത്തുക.',
    },
    family: {
      navLabel: 'കുടുംബ പങ്കിടൽ',
      title: 'കുടുംബവുമായി പങ്കിടുക',
      aboutTwoSentences:
        'ഇന്നത്തെ വിവരം ചെറിയ കുറിപ്പാക്കുന്നു. അയയ്ക്കാൻ "പകർത്തുക" ബട്ടൺ അമർത്തുക.',
    },
    ask: {
      navLabel: 'ചോദ്യം ചോദിക്കുക',
      title: 'ചോദ്യം ചോദിക്കുക',
      aboutTwoSentences:
        'ആശുപത്രി വാക്കുകൾ 2 ചെറിയ പോയിന്റുകളിൽ വിശദീകരിക്കുന്നു. ഒരു വാക്ക് തിരഞ്ഞെടുക്കുക.',
    },
  },
  reader: {
    uploadBtn: 'ഫയൽ അപ്‌ലോഡ്',
    pastePlaceholder: 'ആശുപത്രി കുറിപ്പിലെ വരി ഒട്ടിക്കുക…',
    simplifyBtn: 'ലളിതമാക്കുക',
    viewOriginalBtn: 'യഥാർത്ഥ രേഖ കാണുക',
    hideOriginalBtn: 'യഥാർത്ഥ രേഖ മറയ്ക്കുക',
    originalSample:
      'മാതൃകാ കുറിപ്പ്:\n• Clopidogrel 75mg പ്രഭാതഭക്ഷണത്തിന് ശേഷം\n• Aspirin 75mg ഉച്ചഭക്ഷണത്തിന് ശേഷം\n• Atorvastatin 40mg രാത്രി ഉറങ്ങും മുമ്പ്\n• Metoprolol 25mg രാവിലെ (നാഡിമിടിപ്പ് നോക്കുക — ഡോക്ടറോട് ചോദിക്കുക)\n• ഡിസം 15-ന് മുമ്പ് വെറും വയറ്റിൽ രക്തപരിശോധന',
    unclearTag: 'ഡോക്ടറുമായി ഉറപ്പാക്കുക',
    confirmCheck: 'യഥാർത്ഥ ആശുപത്രി രേഖയുമായി ഞാൻ ഇത് പരിശോധിച്ചു',
    saveBtn: 'മരുന്ന് പട്ടികയിൽ സേവ് ചെയ്യുക',
    savedToast: 'പട്ടികയിൽ സേവ് ചെയ്തു!',
    addedTag: 'ചേർത്തു',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'ഉച്ചയ്ക്ക് 1 ഗുളിക · രക്തയോട്ടം സുഗമമാക്കും',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'രാവിലെ 1 ഗുളിക · നാഡിമിടിപ്പ് പരിശോധിക്കുക',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'രാവിലെ',
    afternoon: 'ഉച്ചയ്ക്ക്',
    night: 'രാത്രി',
    takenCountLabel: 'ഇന്ന് കഴിച്ചത്',
    markTaken: 'കഴിച്ചു',
    takenTag: 'കഴിച്ചു',
    doctorCheckTag: 'അളവ് ചോദിക്കുക',
    noneLabel: 'ഇവിടെ മരുന്നില്ല',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'പ്രഭാതഭക്ഷണ ശേഷം · സ്റ്റെന്റ് സംരക്ഷണം',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'ഉറങ്ങും മുമ്പ് · കൊളസ്ട്രോൾ കുറയ്ക്കും',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ഡോക്ടറെ വിളിക്കുക',
    normalTag: 'സാധാരണ സുഖപ്പെടൽ',
    callDoctorTitle: 'ഉടൻ ഡോക്ടറെ വിളിക്കുക',
    normalTitle: 'സാധാരണ ലക്ഷണങ്ങൾ',
    warningSigns: [
      'വിശ്രമിക്കുമ്പോഴും നെഞ്ചിൽ ഭാരം അല്ലെങ്കിൽ വേദന',
      'പെട്ടെന്നുള്ള ശ്വാസതടസ്സം അല്ലെങ്കിൽ തലകറക്കം',
      'കൈത്തണ്ടയിൽ രക്തസ്രാവം, നീര് അല്ലെങ്കിൽ പനി',
    ],
    normalSigns: [
      'ആദ്യ ആഴ്ച ചെറിയ ക്ഷീണം',
      'ചെറിയ ചതവ് പതുക്കെ മങ്ങുന്നത്',
    ],
    upcomingTitle: 'വരാനിരിക്കുന്ന പരിശോധനകൾ',
    markDone: 'പൂർത്തിയായി',
    doneTag: 'പൂർത്തിയായി',
    items: [
      {
        id: 'c-1',
        title: 'വെറും വയറ്റിൽ രക്തപരിശോധന',
        whenLabel: 'നാളെ · രാവിലെ 7:30',
        prepTip: '12 മണിക്കൂർ മുമ്പ് വെള്ളം മാത്രം',
        done: false,
      },
      {
        id: 'c-2',
        title: 'ഹൃദയ ക്ലിനിക് സന്ദർശനം',
        whenLabel: 'ഡിസം 15 · രാവിലെ 10:30',
        prepTip: 'റിപ്പോർട്ടും ഫയലും കരുതുക',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'രോഗി',
    caregiverLabel: 'കുടുംബാംഗങ്ങൾ',
    takenLabel: 'കഴിച്ച മരുന്നുകൾ',
    nextVisitLabel: 'അടുത്ത സന്ദർശനം',
    copyBtn: 'വിവരം പകർത്തുക',
    copiedTag: 'പകർത്തി!',
    shareHeader: 'CareBridge വിവരം — രമേശ് നായർ',
  },
  ask: {
    placeholder: 'ഒരു വാക്ക് ടൈപ്പ് ചെയ്യുക (ഉദാ: OD)…',
    tapPrompt: '2 ചെറിയ പോയിന്റുകൾക്കായി തൊടുക:',
    fallbackBullets: [
      'ദ്രുത പട്ടികയിൽ കണ്ടെത്തിയില്ല.',
      'നിങ്ങളുടെ ഡോക്ടറോടോ ഫാർമസിസ്റ്റിനോടോ ചോദിക്കുക.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = ദിവസം 1 തവണ, BD = 2 തവണ.',
          'HS = രാത്രി ഉറങ്ങും മുമ്പ്.',
        ],
      },
      {
        id: 'g2',
        term: 'വെറും വയറ്റിൽ',
        bullets: [
          '12 മണിക്കൂർ ഭക്ഷണം, പാൽ, ചായ ഒഴിവാക്കുക.',
          'ശുദ്ധജലം കുടിക്കാം.',
        ],
      },
      {
        id: 'g3',
        term: 'രക്തം നേർപ്പിക്കൽ',
        bullets: [
          'സ്റ്റെന്റിൽ രക്തം കട്ടപിടിക്കുന്നത് തടയുന്നു.',
          'ഡോക്ടറോട് ചോദിക്കാതെ നിർത്തരുത്.',
        ],
      },
      {
        id: 'g4',
        term: 'നാഡിമിടിപ്പ്',
        bullets: [
          'ചില ഗുളികകൾ ഹൃദയമിടിപ്പ് കുറയ്ക്കും.',
          'സുരക്ഷിത നിരക്ക് ക്ലിനിക്കിൽ ചോദിക്കുക.',
        ],
      },
    ],
  },
};
