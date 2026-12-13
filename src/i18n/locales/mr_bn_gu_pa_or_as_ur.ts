import { TranslationDictionary } from '../types';

export const mr: TranslationDictionary = {
  code: 'mr',
  nativeName: 'मराठी',
  englishName: 'Marathi',
  brandName: 'CareBridge AI',
  languageLabel: 'भाषा',
  searchLanguage: '26 भाषा शोधा…',
  pauseAnimation: 'अॅनिमेशन थांबवा',
  resumeAnimation: 'अॅनिमेशन सुरू करा',
  backToHome: 'मुख्य पृष्ठ',
  safetyBadge: 'केवळ नियोजन आणि स्पष्टता — वैद्यकीय सल्ला नाही',
  safetyShort: 'प्रत्येक डोस मूळ कागदपत्राशी किंवा डॉक्टरांशी तपासा.',
  home: {
    sentence: 'गोंधळात टाकणारी रुग्णालयाची कागदपत्रे सोप्या रोजच्या पावलांत बदला',
    cta: 'काळजी योजना उघडा',
    caption: 'घरी बरे होण्यासाठी सोपे दृश्य सहाय्य',
  },
  aboutLabel: 'या सुविधेबद्दल',
  patientChip: 'नमुना · रमेश नायर (घरी दिवस 3)',
  features: {
    reader: {
      navLabel: 'सारांश वाचा',
      title: 'डिस्चार्ज सारांश वाचा',
      aboutTwoSentences:
        'रुग्णालय नोट्सची सोपी यादी बनवते. अपलोड किंवा पेस्ट करा, तपासा आणि जतन करा.',
    },
    medicines: {
      navLabel: 'औषध वेळापत्रक',
      title: 'औषध वेळापत्रक',
      aboutTwoSentences:
        'गोळ्या सकाळ, दुपार आणि रात्र अशा गटांत दाखवते. घेतल्यानंतर "घेतली" दाबा.',
    },
    checkups: {
      navLabel: 'धोक्याची लक्षणे व तपासणी',
      title: 'लक्षणे आणि तपासणी',
      aboutTwoSentences:
        'डॉक्टरांना कधी फोन करावा आणि पुढील भेटी दाखवते. पूर्ण झालेल्या भेटींवर खूण करा.',
    },
    family: {
      navLabel: 'कुटुंब शेअर',
      title: 'कुटुंबासोबत शेअर करा',
      aboutTwoSentences:
        'आजच्या प्रगतीचा छोटा सारांश तयार करते. पाठवण्यासाठी "कॉपी करा" दाबा.',
    },
    ask: {
      navLabel: 'प्रश्न विचारा',
      title: 'सोपा अर्थ विचारा',
      aboutTwoSentences:
        'कठीण वैद्यकीय शब्द दोन छोट्या मुद्द्यांत समजावते. कोणताही शब्द निवडा किंवा टाइप करा.',
    },
  },
  reader: {
    uploadBtn: 'फाइल अपलोड करा',
    pastePlaceholder: 'कागदपत्रातील ओळ येथे पेस्ट करा…',
    simplifyBtn: 'सोपे करा',
    viewOriginalBtn: 'मूळ कागद पहा',
    hideOriginalBtn: 'मूळ कागद लपवा',
    originalSample:
      'नमुना नोंद:\n• Clopidogrel 75mg सकाळी नाश्त्यानंतर\n• Aspirin 75mg दुपारी जेवणानंतर\n• Atorvastatin 40mg रात्री झोपण्यापूर्वी\n• Metoprolol 25mg सकाळी (नाडी तपासा — डॉक्टरांना विचारा)\n• 15 डिसें पूर्वी उपाशी पोटी रक्त तपासणी',
    unclearTag: 'डॉक्टरांशी खात्री करा',
    confirmCheck: 'मी हे माझ्या मूळ रुग्णालय कागदपत्रांशी तपासले आहे',
    saveBtn: 'वेळापत्रकात जतन करा',
    savedToast: 'वेळापत्रकात जतन झाले!',
    addedTag: 'जोडले',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'दुपारी 1 गोळी · रक्तप्रवाह सुरळीत ठेवते',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'सकाळी 1 गोळी · घेण्यापूर्वी नाडी तपासा',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'सकाळ',
    afternoon: 'दुपार',
    night: 'रात्र',
    takenCountLabel: 'आज घेतलेल्या',
    markTaken: 'घेतली',
    takenTag: 'घेतली',
    doctorCheckTag: 'डोस विचारा',
    noneLabel: 'येथे औषध नाही',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'नाश्त्यानंतर · स्टेंटचे संरक्षण',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'झोपण्यापूर्वी · कोलेस्टेरॉल कमी करते',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'डॉक्टरांना कॉल करा',
    normalTag: 'सामान्य सुधारणा',
    callDoctorTitle: 'लगेच डॉक्टरांना फोन करा',
    normalTitle: 'सामान्य लक्षणे',
    warningSigns: [
      'विश्रांती घेतानाही छातीत जडपणा किंवा वेदना',
      'अचानक श्वास लागणे किंवा चक्कर येणे',
      'मनगटावर रक्तस्राव, सूज किंवा ताप येणे',
    ],
    normalSigns: [
      'पहिल्या आठवड्यात थोडा थकवा',
      'मनगटावरचा डाग हळूहळू कमी होणे',
    ],
    upcomingTitle: 'पुढील तपासण्या',
    markDone: 'पूर्ण',
    doneTag: 'पूर्ण झाले',
    items: [
      {
        id: 'c-1',
        title: 'उपाशी पोटी रक्त तपासणी',
        whenLabel: 'उद्या · सकाळी 7:30',
        prepTip: '12 तास आधी फक्त साधे पाणी',
        done: false,
      },
      {
        id: 'c-2',
        title: 'हृदय क्लिनिक तपासणी',
        whenLabel: '15 डिसें · सकाळी 10:30',
        prepTip: 'रक्त अहवाल आणि फाईल सोबत न्या',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'रुग्ण',
    caregiverLabel: 'कुटुंबातील सदस्य',
    takenLabel: 'घेतलेली औषधे',
    nextVisitLabel: 'पुढील तपासणी',
    copyBtn: 'अपडेट कॉपी करा',
    copiedTag: 'कॉपी झाले!',
    shareHeader: 'CareBridge अपडेट — रमेश नायर',
  },
  ask: {
    placeholder: 'वैद्यकीय शब्द लिहा (उदा. OD, उपाशी)…',
    tapPrompt: '2 सोप्या मुद्द्यांसाठी टॅप करा:',
    fallbackBullets: [
      'त्वरित यादीत सापडले नाही.',
      'कृपया डॉक्टर किंवा फार्मासिस्टला विचारा.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = दिवसातून 1 वेळा, BD = 2 वेळा.',
          'HS = रात्री झोपण्यापूर्वी.',
        ],
      },
      {
        id: 'g2',
        term: 'उपाशी तपासणी',
        bullets: [
          '12 तास अन्न, दूध किंवा चहा घेऊ नका.',
          'फक्त साधे पाणी पिऊ शकता.',
        ],
      },
      {
        id: 'g3',
        term: 'रक्त पातळ औषध',
        bullets: [
          'हृदय स्टेंटमध्ये गुठळी होऊ देत नाही.',
          'डॉक्टरांच्या सल्ल्याशिवाय बंद करू नका.',
        ],
      },
      {
        id: 'g4',
        term: 'नाडी तपासा',
        bullets: [
          'काही गोळ्या हृदयाचा वेग कमी करतात.',
          'सुरक्षित आकडा क्लिनिकमध्ये विचारा.',
        ],
      },
    ],
  },
};

export const bn: TranslationDictionary = {
  code: 'bn',
  nativeName: 'বাংলা',
  englishName: 'Bengali',
  brandName: 'CareBridge AI',
  languageLabel: 'ভাষা',
  searchLanguage: '২৬টি ভাষা খুঁজুন…',
  pauseAnimation: 'অ্যানিমেশন থামান',
  resumeAnimation: 'অ্যানিমেশন চালান',
  backToHome: 'হোম',
  safetyBadge: 'শুধুমাত্র ব্যবস্থাপনা ও স্পষ্টতা — চিকিৎসা পরামর্শ নয়',
  safetyShort: 'প্রতিটি ডোজ মূল কাগজ বা ডাক্তারের সাথে মিলিয়ে নিন।',
  home: {
    sentence: 'জটিল হাসপাতালের কাগজপত্রকে সহজ দৈনিক ধাপে বদলে দিন',
    cta: 'যত্ন পরিকল্পনা খুলুন',
    caption: 'বাড়িতে সুস্থ হওয়ার সহজ ভিজ্যুয়াল সহায়তা',
  },
  aboutLabel: 'এই অংশ সম্পর্কে',
  patientChip: 'নমুনা · রমেশ নায়ার (বাড়িতে দিন ৩)',
  features: {
    reader: {
      navLabel: 'সারাংশ পড়ুন',
      title: 'ডিসচার্জ সারাংশ পড়ুন',
      aboutTwoSentences:
        'হাসপাতালের নোটকে সহজ তালিকায় বদলায়। আপলোড বা পেস্ট করে যাচাই ও সংরক্ষণ করুন।',
    },
    medicines: {
      navLabel: 'ওষুধের সময়',
      title: 'ওষুধের সময়সূচি',
      aboutTwoSentences:
        'ওষুধগুলো সকাল, দুপুর ও রাতে ভাগ করে। খাওয়ার পর "খাওয়া হয়েছে" চাপুন।',
    },
    checkups: {
      navLabel: 'সতর্কতা ও পরীক্ষা',
      title: 'সতর্কতা লক্ষণ ও পরীক্ষা',
      aboutTwoSentences:
        'জরুরি লক্ষণ ও আসন্ন ভিজিট দেখায়। সম্পন্ন ভিজিটে টিক দিন।',
    },
    family: {
      navLabel: 'পরিবার শেয়ার',
      title: 'পরিবারের সাথে শেয়ার',
      aboutTwoSentences:
        'আজকের অগ্রগতি এক নজরে সাজায়। পাঠাতে "আপডেট কপি করুন" চাপুন।',
    },
    ask: {
      navLabel: 'প্রশ্ন করুন',
      title: 'সহজ অর্থ জানুন',
      aboutTwoSentences:
        'কঠিন শব্দ ২টি ছোট পয়েন্টে বোঝায়। শব্দে ট্যাপ করুন বা লিখুন।',
    },
  },
  reader: {
    uploadBtn: 'ফাইল আপলোড',
    pastePlaceholder: 'হাসপাতালের নোটের লাইন পেস্ট করুন…',
    simplifyBtn: 'সহজ করুন',
    viewOriginalBtn: 'মূল কাগজ দেখুন',
    hideOriginalBtn: 'মূল কাগজ লুকান',
    originalSample:
      'নমুনা নোট:\n• Clopidogrel 75mg সকালে নাশতার পর\n• Aspirin 75mg দুপুরে ভাতের পর\n• Atorvastatin 40mg রাতে শোয়ার আগে\n• Metoprolol 25mg সকালে (নাড়ি দেখুন — ডাক্তারকে জিজ্ঞাসা করুন)\n• ১৫ ডিসেম্বরের আগে খালি পেটে রক্ত পরীক্ষা',
    unclearTag: 'ডাক্তারের সাথে নিশ্চিত করুন',
    confirmCheck: 'আমি এটি আমার মূল হাসপাতালের কাগজের সাথে মিলিয়ে দেখেছি',
    saveBtn: 'ওষুধের তালিকায় সেভ করুন',
    savedToast: 'তালিকায় সেভ হয়েছে!',
    addedTag: 'যোগ হয়েছে',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'দুপুরে ১টি ট্যাবলেট · রক্ত চলাচল ঠিক রাখে',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'সকালে ১টি · খাওয়ার আগে নাড়ি দেখুন',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'সকাল',
    afternoon: 'দুপুর',
    night: 'রাত',
    takenCountLabel: 'আজ খাওয়া হয়েছে',
    markTaken: 'খাওয়া হয়েছে',
    takenTag: 'খাওয়া হয়েছে',
    doctorCheckTag: 'ডোজ জানুন',
    noneLabel: 'এখানে কোনো ওষুধ নেই',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'নাশতার পর · স্টেন্ট সুরক্ষায়',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'ঘুমানোর আগে · কোলেস্টেরল কমায়',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ডাক্তারকে কল করুন',
    normalTag: 'স্বাভাবিক সুস্থতা',
    callDoctorTitle: 'সাথে সাথে ডাক্তারকে কল করুন',
    normalTitle: 'স্বাভাবিক লক্ষণ',
    warningSigns: [
      'বিশ্রামে বুকে চাপ বা ব্যথা',
      'হঠাৎ শ্বাসকষ্ট বা মাথা ঘোরা',
      'কবজিতে রক্তপাত, ফোলা বা জ্বর',
    ],
    normalSigns: [
      'প্রথম সপ্তাহে হালকা ক্লান্তি',
      'ছোট দাগ ধীরে ধীরে কমে যাওয়া',
    ],
    upcomingTitle: 'আসন্ন পরীক্ষা',
    markDone: 'সম্পন্ন',
    doneTag: 'সম্পন্ন',
    items: [
      {
        id: 'c-1',
        title: 'খালি পেটে রক্ত পরীক্ষা',
        whenLabel: 'আগামীকাল · সকাল ৭:৩০',
        prepTip: '১২ ঘণ্টা আগে শুধু জল',
        done: false,
      },
      {
        id: 'c-2',
        title: 'হৃদরোগ ক্লিনিক ভিজিট',
        whenLabel: '১৫ ডিসে · সকাল ১০:৩০',
        prepTip: 'রিপোর্ট ও ফাইল সাথে নিন',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'রোগী',
    caregiverLabel: 'পরিবারের সদস্য',
    takenLabel: 'খাওয়া ওষুধ',
    nextVisitLabel: 'পরবর্তী চেকআপ',
    copyBtn: 'আপডেট কপি করুন',
    copiedTag: 'কপি হয়েছে!',
    shareHeader: 'CareBridge আপডেট — রমেশ নায়ার',
  },
  ask: {
    placeholder: 'একটি শব্দ লিখুন (যেমন OD, খালি পেট)…',
    tapPrompt: '২টি সহজ পয়েন্টের জন্য ট্যাপ করুন:',
    fallbackBullets: [
      'দ্রুত তালিকায় পাওয়া যায়নি।',
      'অনুগ্রহ করে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞাসা করুন।',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = দিনে ১ বার, BD = ২ বার।',
          'HS = রাতে ঘুমানোর আগে।',
        ],
      },
      {
        id: 'g2',
        term: 'খালি পেটে পরীক্ষা',
        bullets: [
          '১২ ঘণ্টা খাবার, দুধ বা চা নয়।',
          'সাধারণ জল পান করা যাবে।',
        ],
      },
      {
        id: 'g3',
        term: 'রক্ত পাতলা ওষুধ',
        bullets: [
          'হৃদয় স্টেন্টে রক্ত জমাট বাঁধতে দেয় না।',
          'ডাক্তারের পরামর্শ ছাড়া বন্ধ করবেন না।',
        ],
      },
      {
        id: 'g4',
        term: 'নাড়ি দেখুন',
        bullets: [
          'কিছু ওষুধ হৃদস্পন্দন ধীর করে।',
          'ক্লিনিক থেকে নিরাপদ সংখ্যা জেনে নিন।',
        ],
      },
    ],
  },
};

export const gu: TranslationDictionary = {
  code: 'gu',
  nativeName: 'ગુજરાતી',
  englishName: 'Gujarati',
  brandName: 'CareBridge AI',
  languageLabel: 'ભાષા',
  searchLanguage: '26 ભાષાઓ શોધો…',
  pauseAnimation: 'એનિમેશન થોભાવો',
  resumeAnimation: 'એનિમેશન ચલાવો',
  backToHome: 'હોમ',
  safetyBadge: 'ફક્ત વ્યવસ્થા અને સ્પષ્ટતા — તબીબી સલાહ નથી',
  safetyShort: 'દરેક ડોઝ મૂળ કાગળ અથવા ડૉક્ટર સાથે ચકાસો.',
  home: {
    sentence: 'ગૂંચવણભર્યા હોસ્પિટલ કાગળોને સરળ દૈનિક પગલાંમાં ફેરવો',
    cta: 'સંભાળ યોજના ખોલો',
    caption: 'ઘરે સાજા થવા માટે સરળ દ્રશ્ય સહાય',
  },
  aboutLabel: 'આ સુવિધા વિશે',
  patientChip: 'નમૂનો · રમેશ નાયર (ઘરે દિવસ 3)',
  features: {
    reader: {
      navLabel: 'સારાંશ વાંચો',
      title: 'ડિસ્ચાર્જ સારાંશ વાંચો',
      aboutTwoSentences:
        'હોસ્પિટલ નોટ્સને સરળ યાદીમાં ફેરવે છે. અપલોડ કે પેસ્ટ કરી ચકાસો અને સાચવો.',
    },
    medicines: {
      navLabel: 'દવા સમય',
      title: 'દવાનું સમયપત્રક',
      aboutTwoSentences:
        'ગોળીઓને સવાર, બપોર અને રાતમાં ગોઠવે છે. દરેક ડોઝ પછી "લીધી" દબાવો.',
    },
    checkups: {
      navLabel: 'ચેતવણી અને તપાસ',
      title: 'ચેતવણી સંકેતો અને તપાસ',
      aboutTwoSentences:
        'જરૂરી લક્ષણો અને આગામી મુલાકાતો બતાવે છે. પૂર્ણ થયેલી મુલાકાત પર નિશાન કરો.',
    },
    family: {
      navLabel: 'પરિવાર શેર',
      title: 'પરિવાર સાથે શેર કરો',
      aboutTwoSentences:
        'આજની પ્રગતિનો ટૂંકો સારાંશ બનાવે છે. મોકલવા "અપડેટ કોપી કરો" દબાવો.',
    },
    ask: {
      navLabel: 'પ્રશ્ન પૂછો',
      title: 'સરળ અર્થ પૂછો',
      aboutTwoSentences:
        'હોસ્પિટલના શબ્દો બે ટૂંકા મુદ્દામાં સમજાવે છે. કોઈ શબ્દ દબાવો કે લખો.',
    },
  },
  reader: {
    uploadBtn: 'ફાઇલ અપલોડ',
    pastePlaceholder: 'હોસ્પિટલ કાગળની લાઇન પેસ્ટ કરો…',
    simplifyBtn: 'સરળ બનાવો',
    viewOriginalBtn: 'મૂળ કાગળ જુઓ',
    hideOriginalBtn: 'મૂળ કાગળ છુપાવો',
    originalSample:
      'નમૂના નોંધ:\n• Clopidogrel 75mg સવારે નાસ્તા પછી\n• Aspirin 75mg બપોરે જમ્યા પછી\n• Atorvastatin 40mg રાત્રે સૂતા પહેલા\n• Metoprolol 25mg સવારે (નાડી તપાસો — ડૉક્ટરને પૂછો)\n• 15 ડિસે પહેલાં ભૂખ્યા પેટે લોહીની તપાસ',
    unclearTag: 'ડૉક્ટર સાથે ખાતરી કરો',
    confirmCheck: 'મેં આ મારા મૂળ હોસ્પિટલ કાગળો સાથે ચકાસ્યું છે',
    saveBtn: 'સમયપત્રકમાં સાચવો',
    savedToast: 'સમયપત્રકમાં સાચવ્યું!',
    addedTag: 'ઉમેરાયું',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'બપોરે 1 ગોળી · લોહીનો પ્રવાહ સરળ રાખે',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'સવારે 1 ગોળી · લેતા પહેલા નાડી તપાસો',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'સવાર',
    afternoon: 'બપોર',
    night: 'રાત',
    takenCountLabel: 'આજે લીધેલી',
    markTaken: 'લીધી',
    takenTag: 'લીધી',
    doctorCheckTag: 'ડોઝ પૂછો',
    noneLabel: 'અહીં કોઈ દવા નથી',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'નાસ્તા પછી · સ્ટેન્ટની સુરક્ષા',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'સૂતા પહેલા · કોલેસ્ટ્રોલ ઘટાડે',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ડૉક્ટરને કૉલ કરો',
    normalTag: 'સામાન્ય સુધારો',
    callDoctorTitle: 'તરત ડૉક્ટરને ફોન કરો',
    normalTitle: 'સામાન્ય લક્ષણો',
    warningSigns: [
      'આરામ વખતે છાતીમાં ભારેપણું કે દુખાવો',
      'અચાનક શ્વાસ ચડવો કે ચક્કર આવવા',
      'કાંડા પર લોહી, સોજો કે તાવ આવવો',
    ],
    normalSigns: [
      'પહેલા અઠવાડિયે થોડો થાક લાગવો',
      'કાંડાનો નાનો ડાઘ ધીમે ઘટવો',
    ],
    upcomingTitle: 'આગામી તપાસ',
    markDone: 'પૂર્ણ',
    doneTag: 'પૂર્ણ થયું',
    items: [
      {
        id: 'c-1',
        title: 'ભૂખ્યા પેટે લોહીની તપાસ',
        whenLabel: 'આવતીકાલે · સવારે 7:30',
        prepTip: '12 કલાક પહેલાં ફક્ત પાણી',
        done: false,
      },
      {
        id: 'c-2',
        title: 'હૃદય ક્લિનિક તપાસ',
        whenLabel: '15 ડિસે · સવારે 10:30',
        prepTip: 'રિપોર્ટ અને ફાઇલ સાથે લો',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'દર્દી',
    caregiverLabel: 'પરિવારના સભ્યો',
    takenLabel: 'લીધેલી દવાઓ',
    nextVisitLabel: 'આગલી તપાસ',
    copyBtn: 'અપડેટ કોપી કરો',
    copiedTag: 'કોપી થયું!',
    shareHeader: 'CareBridge અપડેટ — રમેશ નાયર',
  },
  ask: {
    placeholder: 'શબ્દ લખો (દા.ત. OD, ભૂખ્યા)…',
    tapPrompt: '2 ટૂંકા મુદ્દા માટે દબાવો:',
    fallbackBullets: [
      'ઝડપી યાદીમાં મળ્યું નથી.',
      'તમારા ડૉક્ટર કે ફાર્માસિસ્ટને પૂછો.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = દિવસમાં 1 વાર, BD = 2 વાર.',
          'HS = રાત્રે સૂતા પહેલાં.',
        ],
      },
      {
        id: 'g2',
        term: 'ભૂખ્યા પેટે તપાસ',
        bullets: [
          '12 કલાક ખોરાક, દૂધ કે ચા નહીં.',
          'સાદું પાણી પી શકાય છે.',
        ],
      },
      {
        id: 'g3',
        term: 'લોહી પાતળી દવા',
        bullets: [
          'હૃદય સ્ટેન્ટમાં ગાંઠ થતી અટકાવે.',
          'ડૉક્ટરને પૂછ્યા વિના બંધ ન કરો.',
        ],
      },
      {
        id: 'g4',
        term: 'નાડી તપાસો',
        bullets: [
          'કેટલીક ગોળીઓ ધબકારા ધીમા કરે છે.',
          'સલામત આંકડો ક્લિનિકમાં પૂછો.',
        ],
      },
    ],
  },
};

export const pa: TranslationDictionary = {
  code: 'pa',
  nativeName: 'ਪੰਜਾਬੀ',
  englishName: 'Punjabi',
  brandName: 'CareBridge AI',
  languageLabel: 'ਭਾਸ਼ਾ',
  searchLanguage: '26 ਭਾਸ਼ਾਵਾਂ ਖੋਜੋ…',
  pauseAnimation: 'ਐਨੀਮੇਸ਼ਨ ਰੋਕੋ',
  resumeAnimation: 'ਐਨੀਮੇਸ਼ਨ ਚਲਾਓ',
  backToHome: 'ਹੋਮ',
  safetyBadge: 'ਸਿਰਫ਼ ਪ੍ਰਬੰਧ ਅਤੇ ਸਪਸ਼ਟਤਾ — ਡਾਕਟਰੀ ਸਲਾਹ ਨਹੀਂ',
  safetyShort: 'ਹਰ ਖੁਰਾਕ ਅਸਲ ਕਾਗਜ਼ ਜਾਂ ਡਾਕਟਰ ਨਾਲ ਮਿਲਾਓ।',
  home: {
    sentence: 'ਉਲਝਣ ਭਰੇ ਹਸਪਤਾਲ ਕਾਗਜ਼ਾਂ ਨੂੰ ਸੌਖੇ ਰੋਜ਼ਾਨਾ ਕਦਮਾਂ ਵਿੱਚ ਬਦਲੋ',
    cta: 'ਦੇਖਭਾਲ ਯੋਜਨਾ ਖੋਲ੍ਹੋ',
    caption: 'ਘਰ ਵਿੱਚ ਠੀਕ ਹੋਣ ਲਈ ਸੌਖਾ ਦ੍ਰਿਸ਼ ਸਹਾਰਾ',
  },
  aboutLabel: 'ਇਸ ਬਾਰੇ',
  patientChip: 'ਨਮੂਨਾ · ਰਮੇਸ਼ ਨਾਇਰ (ਘਰ ਵਿੱਚ ਦਿਨ 3)',
  features: {
    reader: {
      navLabel: 'ਸਾਰ ਪੜ੍ਹੋ',
      title: 'ਡਿਸਚਾਰਜ ਸਾਰ ਪੜ੍ਹੋ',
      aboutTwoSentences:
        'ਹਸਪਤਾਲ ਨੋਟਸ ਨੂੰ ਸਾਫ਼ ਸੂਚੀ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਅਪਲੋਡ ਜਾਂ ਪੇਸਟ ਕਰਕੇ ਜਾਂਚੋ ਅਤੇ ਸੇਵ ਕਰੋ।',
    },
    medicines: {
      navLabel: 'ਦਵਾਈ ਸਮਾਂ',
      title: 'ਦਵਾਈ ਸਮਾਂ-ਸਾਰਣੀ',
      aboutTwoSentences:
        'ਗੋਲੀਆਂ ਨੂੰ ਸਵੇਰ, ਦੁਪਹਿਰ ਅਤੇ ਰਾਤ ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਖਾਣ ਤੋਂ ਬਾਅਦ "ਲਈ" ਦਬਾਓ।',
    },
    checkups: {
      navLabel: 'ਚੇਤਾਵਨੀ ਤੇ ਜਾਂਚ',
      title: 'ਚੇਤਾਵਨੀ ਸੰਕੇਤ ਤੇ ਜਾਂਚਾਂ',
      aboutTwoSentences:
        'ਜ਼ਰੂਰੀ ਲੱਛਣ ਅਤੇ ਅਗਲੇ ਚੈਕਅੱਪ ਦਿਖਾਉਂਦਾ ਹੈ। ਪੂਰੀਆਂ ਹੋਈਆਂ ਜਾਂਚਾਂ ਤੇ ਨਿਸ਼ਾਨ ਲਗਾਓ।',
    },
    family: {
      navLabel: 'ਪਰਿਵਾਰ ਸ਼ੇਅਰ',
      title: 'ਪਰਿਵਾਰ ਨਾਲ ਸਾਂਝਾ ਕਰੋ',
      aboutTwoSentences:
        'ਅੱਜ ਦੀ ਪ੍ਰਗਤੀ ਦਾ ਛੋਟਾ ਸਾਰ ਬਣਾਉਂਦਾ ਹੈ। ਭੇਜਣ ਲਈ "ਕਾਪੀ ਕਰੋ" ਦਬਾਓ।',
    },
    ask: {
      navLabel: 'ਸਵਾਲ ਪੁੱਛੋ',
      title: 'ਸੌਖਾ ਅਰਥ ਪੁੱਛੋ',
      aboutTwoSentences:
        'ਡਾਕਟਰੀ ਸ਼ਬਦਾਂ ਨੂੰ 2 ਛੋਟੇ ਨੁਕਤਿਆਂ ਵਿੱਚ ਸਮਝਾਉਂਦਾ ਹੈ। ਕੋਈ ਸ਼ਬਦ ਚੁਣੋ ਜਾਂ ਲਿਖੋ।',
    },
  },
  reader: {
    uploadBtn: 'ਫਾਈਲ ਅਪਲੋਡ',
    pastePlaceholder: 'ਹਸਪਤਾਲ ਨੋਟ ਦੀ ਲਾਈਨ ਪੇਸਟ ਕਰੋ…',
    simplifyBtn: 'ਸੌਖਾ ਕਰੋ',
    viewOriginalBtn: 'ਅਸਲ ਕਾਗਜ਼ ਦੇਖੋ',
    hideOriginalBtn: 'ਅਸਲ ਕਾਗਜ਼ ਲੁਕਾਓ',
    originalSample:
      'ਨਮੂਨਾ ਨੋਟ:\n• Clopidogrel 75mg ਸਵੇਰੇ ਨਾਸ਼ਤੇ ਬਾਅਦ\n• Aspirin 75mg ਦੁਪਹਿਰ ਖਾਣੇ ਬਾਅਦ\n• Atorvastatin 40mg ਰਾਤ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ\n• Metoprolol 25mg ਸਵੇਰੇ (ਨਬਜ਼ ਦੇਖੋ — ਡਾਕਟਰ ਤੋਂ ਪੁੱਛੋ)\n• 15 ਦਸੰ ਤੋਂ ਪਹਿਲਾਂ ਖਾਲੀ ਪੇਟ ਬਲੱਡ ਟੈਸਟ',
    unclearTag: 'ਡਾਕਟਰ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ',
    confirmCheck: 'ਮੈਂ ਇਸ ਨੂੰ ਆਪਣੇ ਅਸਲ ਹਸਪਤਾਲ ਕਾਗਜ਼ਾਂ ਨਾਲ ਜਾਂਚ ਲਿਆ ਹੈ',
    saveBtn: 'ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਸੇਵ ਕਰੋ',
    savedToast: 'ਸੂਚੀ ਵਿੱਚ ਸੇਵ ਹੋ ਗਿਆ!',
    addedTag: 'ਸ਼ਾਮਲ',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'ਦੁਪਹਿਰ 1 ਗੋਲੀ · ਖੂਨ ਦਾ ਵਹਾਅ ਠੀਕ ਰੱਖੇ',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'ਸਵੇਰੇ 1 ਗੋਲੀ · ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਨਬਜ਼ ਦੇਖੋ',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'ਸਵੇਰ',
    afternoon: 'ਦੁਪਹਿਰ',
    night: 'ਰਾਤ',
    takenCountLabel: 'ਅੱਜ ਲਈਆਂ',
    markTaken: 'ਲਈ',
    takenTag: 'ਲਈ ਗਈ',
    doctorCheckTag: 'ਖੁਰਾਕ ਪੁੱਛੋ',
    noneLabel: 'ਇੱਥੇ ਕੋਈ ਦਵਾਈ ਨਹੀਂ',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'ਨਾਸ਼ਤੇ ਬਾਅਦ · ਸਟੈਂਟ ਦੀ ਰੱਖਿਆ',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ · ਕੋਲੈਸਟ੍ਰੋਲ ਘਟਾਏ',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ਡਾਕਟਰ ਨੂੰ ਕਾਲ ਕਰੋ',
    normalTag: 'ਸਧਾਰਨ ਸੁਧਾਰ',
    callDoctorTitle: 'ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਫ਼ੋਨ ਕਰੋ',
    normalTitle: 'ਸਧਾਰਨ ਲੱਛਣ',
    warningSigns: [
      'ਆਰਾਮ ਸਮੇਂ ਛਾਤੀ ਵਿੱਚ ਭਾਰੀਪਨ ਜਾਂ ਦਰਦ',
      'ਅਚਾਨਕ ਸਾਹ ਫੁੱਲਣਾ ਜਾਂ ਚੱਕਰ ਆਉਣਾ',
      'ਗੁੱਟ ਤੇ ਖੂਨ, ਸੋਜ ਜਾਂ ਬੁਖ਼ਾਰ',
    ],
    normalSigns: [
      'ਪਹਿਲੇ ਹਫ਼ਤੇ ਹਲਕੀ ਥਕਾਵਟ',
      'ਛੋਟਾ ਨਿਸ਼ਾਨ ਹੌਲੀ-ਹੌਲੀ ਘਟਣਾ',
    ],
    upcomingTitle: 'ਅਗਲੇ ਚੈਕਅੱਪ',
    markDone: 'ਹੋ ਗਿਆ',
    doneTag: 'ਪੂਰਾ ਹੋਇਆ',
    items: [
      {
        id: 'c-1',
        title: 'ਖਾਲੀ ਪੇਟ ਬਲੱਡ ਟੈਸਟ',
        whenLabel: 'ਕੱਲ੍ਹ · ਸਵੇਰੇ 7:30',
        prepTip: '12 ਘੰਟੇ ਪਹਿਲਾਂ ਸਿਰਫ਼ ਪਾਣੀ',
        done: false,
      },
      {
        id: 'c-2',
        title: 'ਦਿਲ ਕਲੀਨਿਕ ਵਿਜ਼ਿਟ',
        whenLabel: '15 ਦਸੰ · ਸਵੇਰੇ 10:30',
        prepTip: 'ਰਿਪੋਰਟ ਅਤੇ ਫਾਈਲ ਨਾਲ ਲਓ',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'ਮਰੀਜ਼',
    caregiverLabel: 'ਪਰਿਵਾਰਕ ਮੈਂਬਰ',
    takenLabel: 'ਲਈਆਂ ਦਵਾਈਆਂ',
    nextVisitLabel: 'ਅਗਲਾ ਚੈਕਅੱਪ',
    copyBtn: 'ਅੱਪਡੇਟ ਕਾਪੀ ਕਰੋ',
    copiedTag: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
    shareHeader: 'CareBridge ਅੱਪਡੇਟ — ਰਮੇਸ਼ ਨਾਇਰ',
  },
  ask: {
    placeholder: 'ਸ਼ਬਦ ਲਿਖੋ (ਜਿਵੇਂ OD, ਖਾਲੀ ਪੇਟ)…',
    tapPrompt: '2 ਛੋਟੇ ਨੁਕਤਿਆਂ ਲਈ ਦਬਾਓ:',
    fallbackBullets: [
      'ਤੇਜ਼ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਮਿਲਿਆ।',
      'ਆਪਣੇ ਡਾਕਟਰ ਜਾਂ ਫਾਰਮਾਸਿਸਟ ਤੋਂ ਪੁੱਛੋ।',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = ਦਿਨ ਵਿੱਚ 1 ਵਾਰ, BD = 2 ਵਾਰ।',
          'HS = ਰਾਤ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ।',
        ],
      },
      {
        id: 'g2',
        term: 'ਖਾਲੀ ਪੇਟ ਟੈਸਟ',
        bullets: [
          '12 ਘੰਟੇ ਖਾਣਾ, ਦੁੱਧ ਜਾਂ ਚਾਹ ਨਹੀਂ।',
          'ਸਾਦਾ ਪਾਣੀ ਪੀ ਸਕਦੇ ਹੋ।',
        ],
      },
      {
        id: 'g3',
        term: 'ਖੂਨ ਪਤਲਾ ਦਵਾਈ',
        bullets: [
          'ਦਿਲ ਦੇ ਸਟੈਂਟ ਵਿੱਚ ਗੰਢ ਰੋਕਦੀ ਹੈ।',
          'ਡਾਕਟਰ ਤੋਂ ਪੁੱਛੇ ਬਿਨਾਂ ਨਾ ਛੱਡੋ।',
        ],
      },
      {
        id: 'g4',
        term: 'ਨਬਜ਼ ਦੇਖੋ',
        bullets: [
          'ਕੁਝ ਗੋਲੀਆਂ ਧੜਕਣ ਹੌਲੀ ਕਰਦੀਆਂ ਹਨ।',
          'ਸੁਰੱਖਿਅਤ ਗਿਣਤੀ ਕਲੀਨਿਕ ਤੋਂ ਪੁੱਛੋ।',
        ],
      },
    ],
  },
};

export const or: TranslationDictionary = {
  code: 'or',
  nativeName: 'ଓଡ଼ିଆ',
  englishName: 'Odia',
  brandName: 'CareBridge AI',
  languageLabel: 'ଭାଷା',
  searchLanguage: '୨୬ଟି ଭାଷା ଖୋଜନ୍ତୁ…',
  pauseAnimation: 'ଆନିମେସନ୍ ବନ୍ଦ କରନ୍ତୁ',
  resumeAnimation: 'ଆନିମେସନ୍ ଚଲାନ୍ତୁ',
  backToHome: 'ହୋମ୍',
  safetyBadge: 'କେବଳ ବ୍ୟବସ୍ଥା ଓ ସ୍ପଷ୍ଟତା — ଚିକିତ୍ସା ପରାମର୍ଶ ନୁହେଁ',
  safetyShort: 'ପ୍ରତି ମାତ୍ରା ମୂଳ କାଗଜ କିମ୍ବା ଡାକ୍ତରଙ୍କ ସହ ଯାଞ୍ଚ କରନ୍ତୁ।',
  home: {
    sentence: 'ଜଟିଳ ଡାକ୍ତରଖାନା କାଗଜପତ୍ରକୁ ସରଳ ଦୈନିକ ପଦକ୍ଷେପରେ ବଦଳାନ୍ତୁ',
    cta: 'ଯତ୍ନ ଯୋଜନା ଖୋଲନ୍ତୁ',
    caption: 'ଘରେ ସୁସ୍ଥ ହେବା ପାଇଁ ସରଳ ଦୃଶ୍ୟ ସହାୟତା',
  },
  aboutLabel: 'ଏହି ସୁବିଧା ବିଷୟରେ',
  patientChip: 'ନମୁନା · ରମେଶ ନାୟାର (ଘରେ ଦିନ ୩)',
  features: {
    reader: {
      navLabel: 'ସାରାଂଶ ପଢ଼ନ୍ତୁ',
      title: 'ଡିସଚାର୍ଜ ସାରାଂଶ ପଢ଼ନ୍ତୁ',
      aboutTwoSentences:
        'ଡାକ୍ତରଖାନା ନୋଟ୍‌କୁ ସରଳ ତାଲିକାରେ ପରିଣତ କରେ। ଅପଲୋଡ୍ ବା ପେଷ୍ଟ କରି ଯାଞ୍ଚ ଓ ସେଭ୍ କରନ୍ତୁ।',
    },
    medicines: {
      navLabel: 'ଔଷଧ ସମୟ',
      title: 'ଔଷଧ ସମୟସୂଚୀ',
      aboutTwoSentences:
        'ବଟିକାଗୁଡ଼ିକୁ ସକାଳ, ଅପରାହ୍ଣ ଓ ରାତିରେ ଭାଗ କରେ। ନେବା ପରେ "ନିଆଗଲା" ଦବାନ୍ତୁ।',
    },
    checkups: {
      navLabel: 'ସତର୍କତା ଓ ପରୀକ୍ଷା',
      title: 'ସତର୍କ ସୂଚନା ଓ ପରୀକ୍ଷା',
      aboutTwoSentences:
        'ଜରୁରୀ ଲକ୍ଷଣ ଓ ଆଗାମୀ ଭିଜିଟ୍ ଦେଖାଏ। ସମ୍ପୂର୍ଣ୍ଣ ହୋଇଥିବା ଭିଜିଟ୍ ଚିହ୍ନଟ କରନ୍ତୁ।',
    },
    family: {
      navLabel: 'ପରିବାର ସେୟାର୍',
      title: 'ପରିବାର ସହ ବାଣ୍ଟନ୍ତୁ',
      aboutTwoSentences:
        'ଆଜିର ପ୍ରଗତିକୁ ଏକ ଛୋଟ ସାରାଂଶ କରେ। ପଠାଇବାକୁ "କପି କରନ୍ତୁ" ଦବାନ୍ତୁ।',
    },
    ask: {
      navLabel: 'ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ',
      title: 'ସରଳ ଅର୍ଥ ପଚାରନ୍ତୁ',
      aboutTwoSentences:
        'ଡାକ୍ତରୀ ଶବ୍ଦକୁ ୨ଟି ଛୋଟ ବିନ୍ଦୁରେ ବୁଝାଏ। କୌଣସି ଶବ୍ଦ ଦବାନ୍ତୁ ବା ଟାଇପ୍ କରନ୍ତୁ।',
    },
  },
  reader: {
    uploadBtn: 'ଫାଇଲ୍ ଅପଲୋଡ୍',
    pastePlaceholder: 'କାଗଜର ଏକ ଧାଡ଼ି ପେଷ୍ଟ କରନ୍ତୁ…',
    simplifyBtn: 'ସରଳ କରନ୍ତୁ',
    viewOriginalBtn: 'ମୂଳ କାଗଜ ଦେଖନ୍ତୁ',
    hideOriginalBtn: 'ମୂଳ କାଗଜ ଲୁଚାନ୍ତୁ',
    originalSample:
      'ନମୁନା ନୋଟ୍:\n• Clopidogrel 75mg ସକାଳ ଜଳଖିଆ ପରେ\n• Aspirin 75mg ମଧ୍ୟାହ୍ନ ଭୋଜନ ପରେ\n• Atorvastatin 40mg ରାତି ଶୋଇବା ପୂର୍ବରୁ\n• Metoprolol 25mg ସକାଳେ (ନାଡ଼ି ଦେଖନ୍ତୁ — ଡାକ୍ତରଙ୍କୁ ପଚାରନ୍ତୁ)\n• ୧୫ ଡିସେ ପୂର୍ବରୁ ଖାଲି ପେଟ ରକ୍ତ ପରୀକ୍ଷା',
    unclearTag: 'ଡାକ୍ତରଙ୍କ ସହ ନିଶ୍ଚିତ କରନ୍ତୁ',
    confirmCheck: 'ମୁଁ ଏହାକୁ ମୋର ମୂଳ ଡାକ୍ତରଖାନା କାଗଜ ସହ ଯାଞ୍ଚ କରିଛି',
    saveBtn: 'ତାଲିକାରେ ସେଭ୍ କରନ୍ତୁ',
    savedToast: 'ତାଲିକାରେ ସେଭ୍ ହେଲା!',
    addedTag: 'ଯୋଡ଼ାଗଲା',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'ମଧ୍ୟାହ୍ନ ୧ ବଟିକା · ରକ୍ତ ପ୍ରବାହ ଠିକ୍ ରଖେ',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'ସକାଳେ ୧ · ନେବା ପୂର୍ବରୁ ନାଡ଼ି ଦେଖନ୍ତୁ',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'ସକାଳ',
    afternoon: 'ଅପରାହ୍ଣ',
    night: 'ରାତି',
    takenCountLabel: 'ଆଜି ନିଆଯାଇଛି',
    markTaken: 'ନିଆଗଲା',
    takenTag: 'ନିଆଗଲା',
    doctorCheckTag: 'ମାତ୍ରା ପଚାରନ୍ତୁ',
    noneLabel: 'ଏଠାରେ ଔଷଧ ନାହିଁ',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'ଜଳଖିଆ ପରେ · ଷ୍ଟେଣ୍ଟ ସୁରକ୍ଷା',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'ଶୋଇବା ପୂର୍ବରୁ · କୋଲେଷ୍ଟେରଲ୍ କମାଏ',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ଡାକ୍ତରଙ୍କୁ କଲ୍ କରନ୍ତୁ',
    normalTag: 'ସାଧାରଣ ସୁସ୍ଥତା',
    callDoctorTitle: 'ତୁରନ୍ତ ଡାକ୍ତରଙ୍କୁ ଫୋନ୍ କରନ୍ତୁ',
    normalTitle: 'ସାଧାରଣ ଲକ୍ଷଣ',
    warningSigns: [
      'ବିଶ୍ରାମ ସମୟରେ ଛାତିରେ ଚାପ ବା ଯନ୍ତ୍ରଣା',
      'ହଠାତ୍ ନିଃଶ୍ୱାସ କଷ୍ଟ ବା ମୁଣ୍ଡ ବୁଲାଇବା',
      'ମଣିବନ୍ଧରେ ରକ୍ତସ୍ରାବ, ଫୁଲା ବା ଜ୍ୱର',
    ],
    normalSigns: [
      'ପ୍ରଥମ ସପ୍ତାହରେ ସାମାନ୍ୟ ଥକାପଣ',
      'ଛୋଟ ଦାଗ ଧୀରେ କମିଯିବା',
    ],
    upcomingTitle: 'ଆଗାମୀ ପରୀକ୍ଷା',
    markDone: 'ସମ୍ପୂର୍ଣ୍ଣ',
    doneTag: 'ସମ୍ପୂର୍ଣ୍ଣ',
    items: [
      {
        id: 'c-1',
        title: 'ଖାଲି ପେଟ ରକ୍ତ ପରୀକ୍ଷା',
        whenLabel: 'ଆସନ୍ତାକାଲି · ସକାଳ ୭:୩୦',
        prepTip: '୧୨ ଘଣ୍ଟା ପୂର୍ବରୁ କେବଳ ପାଣି',
        done: false,
      },
      {
        id: 'c-2',
        title: 'ହୃଦୟ କ୍ଲିନିକ୍ ଭିଜିଟ୍',
        whenLabel: '୧୫ ଡିସେ · ସକାଳ ୧୦:୩୦',
        prepTip: 'ରିପୋର୍ଟ ଓ ଫାଇଲ୍ ସାଥିରେ ନିଅନ୍ତୁ',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'ରୋଗୀ',
    caregiverLabel: 'ପରିବାର ସଦସ୍ୟ',
    takenLabel: 'ନିଆଯାଇଥିବା ଔଷଧ',
    nextVisitLabel: 'ପରବର୍ତ୍ତୀ ପରୀକ୍ଷା',
    copyBtn: 'ଅପଡେଟ୍ କପି କରନ୍ତୁ',
    copiedTag: 'କପି ହେଲା!',
    shareHeader: 'CareBridge ଅପଡେଟ୍ — ରମେଶ ନାୟାର',
  },
  ask: {
    placeholder: 'ଶବ୍ଦ ଲେଖନ୍ତୁ (ଯେପରି OD)…',
    tapPrompt: '୨ଟି ଛୋଟ ବିନ୍ଦୁ ପାଇଁ ଦବାନ୍ତୁ:',
    fallbackBullets: [
      'ତ୍ୱରିତ ତାଲିକାରେ ମିଳିଲା ନାହିଁ।',
      'ଦୟାକରି ଡାକ୍ତର ବା ଫାର୍ମାସିଷ୍ଟଙ୍କୁ ପଚାରନ୍ତୁ।',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = ଦିନକୁ ୧ ଥର, BD = ୨ ଥର।',
          'HS = ରାତି ଶୋଇବା ପୂର୍ବରୁ।',
        ],
      },
      {
        id: 'g2',
        term: 'ଖାଲି ପେଟ ପରୀକ୍ଷା',
        bullets: [
          '୧୨ ଘଣ୍ଟା ଖାଦ୍ୟ, କ୍ଷୀର ବା ଚା ନାହିଁ।',
          'ସାଧା ପାଣି ପିଇପାରିବେ।',
        ],
      },
      {
        id: 'g3',
        term: 'ରକ୍ତ ପତଳା ଔଷଧ',
        bullets: [
          'ହୃଦୟ ଷ୍ଟେଣ୍ଟରେ ରକ୍ତ ଜମିବାକୁ ଦିଏନି।',
          'ଡାକ୍ତରଙ୍କୁ ନ ପଚାରି ବନ୍ଦ କରନ୍ତୁନି।',
        ],
      },
      {
        id: 'g4',
        term: 'ନାଡ଼ି ଦେଖନ୍ତୁ',
        bullets: [
          'କିଛି ବଟିକା ହୃଦସ୍ପନ୍ଦନ ଧୀର କରେ।',
          'ନିରାପଦ ସଂଖ୍ୟା କ୍ଲିନିକ୍‌ରେ ପଚାରନ୍ତୁ।',
        ],
      },
    ],
  },
};

export const as: TranslationDictionary = {
  code: 'as',
  nativeName: 'অসমীয়া',
  englishName: 'Assamese',
  brandName: 'CareBridge AI',
  languageLabel: 'ভাষা',
  searchLanguage: '২৬টা ভাষা বিচাৰক…',
  pauseAnimation: 'এনিমেচন ৰখাওক',
  resumeAnimation: 'এনিমেচন চলাওক',
  backToHome: 'হোম',
  safetyBadge: 'কেৱল ব্যৱস্থা আৰু স্পষ্টতা — চিকিৎসা পৰামৰ্শ নহয়',
  safetyShort: 'প্ৰতিটো পালি মূল কাগজ বা চিকিৎসকৰ সৈতে মিলাওক।',
  home: {
    sentence: 'জটিল চিকিৎসালয়ৰ কাগজপত্ৰক সহজ দৈনিক পদক্ষেপলৈ সলনি কৰক',
    cta: 'যত্ন পৰিকল্পনা খোলক',
    caption: 'ঘৰত সুস্থ হোৱাৰ সহজ দৃশ্য সহায়',
  },
  aboutLabel: 'এই সুবিধাৰ বিষয়ে',
  patientChip: 'নমুনা · ৰমেশ নায়াৰ (ঘৰত দিন ৩)',
  features: {
    reader: {
      navLabel: 'সাৰাংশ পঢ়ক',
      title: 'ডিচচাৰ্জ সাৰাংশ পঢ়ক',
      aboutTwoSentences:
        'চিকিৎসালয়ৰ টোকা সহজ তালিকালৈ সলনি কৰে। আপলোড বা পেষ্ট কৰি পৰীক্ষা আৰু চেভ কৰক।',
    },
    medicines: {
      navLabel: 'দৰৱৰ সময়',
      title: 'দৰৱৰ সময়সূচী',
      aboutTwoSentences:
        'বড়ি সমূহ পুৱা, দুপৰীয়া আৰু ৰাতিত ভাগ কৰে। খোৱাৰ পাছত "খোৱা হ’ল" টিপক।',
    },
    checkups: {
      navLabel: 'সতৰ্কতা ও পৰীক্ষা',
      title: 'সতৰ্ক লক্ষণ ও পৰীক্ষা',
      aboutTwoSentences:
        'জৰুৰী লক্ষণ আৰু আগন্তুক ভিজিট দেখুৱায়। সম্পূৰ্ণ ভিজিটত টিক দিয়ক।',
    },
    family: {
      navLabel: 'পৰিয়াল শ্বেয়াৰ',
      title: 'পৰিয়ালৰ সৈতে ভাগ কৰক',
      aboutTwoSentences:
        'আজিৰ অগ্ৰগতিৰ চমু সাৰাংশ বনায়। পঠিয়াবলৈ "কপি কৰক" টিপক।',
    },
    ask: {
      navLabel: 'প্ৰশ্ন সোধক',
      title: 'সহজ অৰ্থ সোধক',
      aboutTwoSentences:
        'চিকিৎসাৰ শব্দ ২টা সৰু কথাত বুজায়। যিকোনো শব্দ টিপক বা লিখক।',
    },
  },
  reader: {
    uploadBtn: 'ফাইল আপলোড',
    pastePlaceholder: 'কাগজৰ এটা শাৰী পেষ্ট কৰক…',
    simplifyBtn: 'সহজ কৰক',
    viewOriginalBtn: 'মূল কাগজ চাওক',
    hideOriginalBtn: 'মূল কাগজ লুকুৱাওক',
    originalSample:
      'নমুনা টোকা:\n• Clopidogrel 75mg পুৱা জলপানৰ পাছত\n• Aspirin 75mg দুপৰীয়া ভাতৰ পাছত\n• Atorvastatin 40mg ৰাতি শোৱাৰ আগত\n• Metoprolol 25mg পুৱা (নাড়ী চাওক — চিকিৎসকক সোধক)\n• ১৫ ডিচেম্বৰৰ আগত খালী পেটত তেজ পৰীক্ষা',
    unclearTag: 'চিকিৎসকৰ সৈতে নিশ্চিত কৰক',
    confirmCheck: 'মই ইয়াক মোৰ মূল চিকিৎসালয় কাগজৰ সৈতে মিলাই চাইছোঁ',
    saveBtn: 'তালিকাত চেভ কৰক',
    savedToast: 'তালিকাত চেভ হ’ল!',
    addedTag: 'যোগ হ’ল',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'দুপৰীয়া ১টা বড়ি · তেজৰ সোঁত ঠিক ৰাখে',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'পুৱা ১টা · খোৱাৰ আগত নাড়ী চাওক',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'পুৱা',
    afternoon: 'দুপৰীয়া',
    night: 'ৰাতি',
    takenCountLabel: 'আজি খোৱা হ’ল',
    markTaken: 'খোৱা হ’ল',
    takenTag: 'খোৱা হ’ল',
    doctorCheckTag: 'পালি সোধক',
    noneLabel: 'ইয়াত দৰৱ নাই',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'জলপানৰ পাছত · ষ্টেণ্ট সুৰক্ষা',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'শোৱাৰ আগত · কলেষ্টেৰল কমায়',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'চিকিৎসকক কল কৰক',
    normalTag: 'স্বাভাৱিক সুস্থতা',
    callDoctorTitle: 'ততালিকে চিকিৎসকক ফোন কৰক',
    normalTitle: 'স্বাভাৱিক লক্ষণ',
    warningSigns: [
      'জিৰণিত বুকুত চাপ বা বিষ',
      'হঠাৎ উশাহ কষ্ট বা মূৰ ঘূৰোৱা',
      'হাতৰ মণিবন্ধত তেজ ওলোৱা, ফুলা বা জ্বৰ',
    ],
    normalSigns: [
      'প্ৰথম সপ্তাহত সামান্য ভাগৰ',
      'সৰু দাগ লাহে লাহে কমি যোৱা',
    ],
    upcomingTitle: 'আগন্তুক পৰীক্ষা',
    markDone: 'সম্পূৰ্ণ',
    doneTag: 'সম্পূৰ্ণ হ’ল',
    items: [
      {
        id: 'c-1',
        title: 'খালী পেটত তেজ পৰীক্ষা',
        whenLabel: 'কাইলৈ · পুৱা ৭:৩০',
        prepTip: '১২ ঘণ্টা আগত কেৱল পানী',
        done: false,
      },
      {
        id: 'c-2',
        title: 'হৃদয় ক্লিনিক ভিজিট',
        whenLabel: '১৫ ডিচে · পুৱা ১০:৩০',
        prepTip: 'ৰিপ’ৰ্ট আৰু ফাইল লগত নিয়ক',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'ৰোগী',
    caregiverLabel: 'পৰিয়ালৰ সদস্য',
    takenLabel: 'খোৱা দৰৱ',
    nextVisitLabel: 'পৰৱৰ্তী ভিজিট',
    copyBtn: 'আপডেট কপি কৰক',
    copiedTag: 'কপি হ’ল!',
    shareHeader: 'CareBridge আপডেট — ৰমেশ নায়াৰ',
  },
  ask: {
    placeholder: 'শব্দ লিখক (যেনে OD)…',
    tapPrompt: '২টা সৰু কথাৰ বাবে টিপক:',
    fallbackBullets: [
      'খৰ তালিকাত পোৱা নগ’ল।',
      'আপোনাৰ চিকিৎসক বা ফাৰ্মাচিষ্টক সোধক।',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = দিনত ১ বাৰ, BD = ২ বাৰ।',
          'HS = ৰাতি শোৱাৰ আগত।',
        ],
      },
      {
        id: 'g2',
        term: 'খালী পেট পৰীক্ষা',
        bullets: [
          '১২ ঘণ্টা আহাৰ, গাখীৰ বা চাহ নাখাব।',
          'সাধাৰণ পানী খাব পাৰি।',
        ],
      },
      {
        id: 'g3',
        term: 'তেজ পাতল দৰৱ',
        bullets: [
          'হৃদয় ষ্টেণ্টত তেজ গোট মাৰিব নিদিয়ে।',
          'চিকিৎসকক নুসুধাকৈ বন্ধ নকৰিব।',
        ],
      },
      {
        id: 'g4',
        term: 'নাড়ী চাওক',
        bullets: [
          'কিছুমান বড়িয়ে হৃদস্পন্দন লেহেম কৰে।',
          'নিৰাপদ সংখ্যা ক্লিনিকত সোধক।',
        ],
      },
    ],
  },
};

export const ur: TranslationDictionary = {
  code: 'ur',
  nativeName: 'اردو',
  englishName: 'Urdu',
  brandName: 'CareBridge AI',
  languageLabel: 'زبان',
  searchLanguage: '26 زبانیں تلاش کریں…',
  pauseAnimation: 'اینیمیشن روکیں',
  resumeAnimation: 'اینیمیشن چلائیں',
  backToHome: 'ہوم',
  safetyBadge: 'صرف ترتیب اور وضاحت — طبی مشورہ نہیں',
  safetyShort: 'ہر خوراک اصل ہسپتال کاغذ یا ڈاکٹر سے ملائیں۔',
  home: {
    sentence: 'پیچیدہ ہسپتال کاغذات کو آسان روزانہ مراحل میں بدلیں',
    cta: 'دیکھ بھال منصوبہ کھولیں',
    caption: 'گھر پر صحت یابی کے لیے سادہ بصری مدد',
  },
  aboutLabel: 'اس فیچر کے بارے میں',
  patientChip: 'نمونہ · رمیش نائر (گھر پر دن 3)',
  features: {
    reader: {
      navLabel: 'خلاصہ پڑھیں',
      title: 'ڈسچارج خلاصہ پڑھیں',
      aboutTwoSentences:
        'ہسپتال نوٹس کو سادہ فہرست میں بدلتا ہے۔ اپ لوڈ یا پیسٹ کریں، جانچیں اور محفوظ کریں۔',
    },
    medicines: {
      navLabel: 'دوا کا شیڈول',
      title: 'دوا کا شیڈول',
      aboutTwoSentences:
        'گولیوں کو صبح، دوپہر اور رات میں تقسیم کرتا ہے۔ لینے کے بعد "لے لی" دبائیں۔',
    },
    checkups: {
      navLabel: 'علامات اور چیک اپ',
      title: 'خطرے کی علامات اور چیک اپ',
      aboutTwoSentences:
        'فوری ڈاکٹر کو کال کرنے کی علامات اور اگلی ملاقاتیں دکھاتا ہے۔ مکمل وزٹ پر نشان لگائیں۔',
    },
    family: {
      navLabel: 'فیملی شیئر',
      title: 'خاندان کے ساتھ شیئر کریں',
      aboutTwoSentences:
        'آج کی پیش رفت کا مختصر خلاصہ بناتا ہے۔ بھیجنے کے لیے "اپ ڈیٹ کاپی کریں" دبائیں۔',
    },
    ask: {
      navLabel: 'سوال پوچھیں',
      title: 'سوال پوچھیں',
      aboutTwoSentences:
        'طبی الفاظ کو دو مختصر نکات میں سمجھاتا ہے۔ کوئی لفظ منتخب کریں یا ٹائپ کریں۔',
    },
  },
  reader: {
    uploadBtn: 'فائل اپ لوڈ',
    pastePlaceholder: 'ہسپتال نوٹ کی سطر پیسٹ کریں…',
    simplifyBtn: 'آسان بنائیں',
    viewOriginalBtn: 'اصل کاغذ دیکھیں',
    hideOriginalBtn: 'اصل کاغذ چھپائیں',
    originalSample:
      'نمونہ نوٹ:\n• Clopidogrel 75mg صبح ناشتے کے بعد\n• Aspirin 75mg دوپہر کھانے کے بعد\n• Atorvastatin 40mg رات سونے سے پہلے\n• Metoprolol 25mg صبح (نبض چیک کریں — ڈاکٹر سے پوچھیں)\n• 15 دسمبر سے پہلے خالی پیٹ خون کا ٹیسٹ',
    unclearTag: 'ڈاکٹر سے تصدیق کریں',
    confirmCheck: 'میں نے اسے اپنے اصل ہسپتال کاغذات سے چیک کر لیا ہے',
    saveBtn: 'شیڈول میں محفوظ کریں',
    savedToast: 'شیڈول میں محفوظ ہو گیا!',
    addedTag: 'شامل کیا گیا',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'دوپہر 1 گولی · خون کا بہاؤ رواں رکھتی ہے',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'صبح 1 گولی · لینے سے پہلے نبض دیکھیں',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'صبح',
    afternoon: 'دوپہر',
    night: 'رات',
    takenCountLabel: 'آج لی گئیں',
    markTaken: 'لے لی',
    takenTag: 'لے لی',
    doctorCheckTag: 'خوراک پوچھیں',
    noneLabel: 'یہاں کوئی دوا نہیں',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'ناشتے کے بعد · سٹینٹ کی حفاظت',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'سونے سے پہلے · کولیسٹرول کم کرے',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'ڈاکٹر کو کال کریں',
    normalTag: 'عام بحالی',
    callDoctorTitle: 'فوراً ڈاکٹر کو کال کریں',
    normalTitle: 'عام علامات',
    warningSigns: [
      'آرام کے وقت سینے میں بھاری پن یا درد',
      'اچانک سانس پھولنا یا چکر آنا',
      'کلائی پر خون، سوجن یا بخار',
    ],
    normalSigns: [
      'پہلے ہفتے ہلکی تھکاوٹ',
      'کلائی کا ہلکا نشان آہستہ کم ہونا',
    ],
    upcomingTitle: 'آنے والے چیک اپ',
    markDone: 'مکمل',
    doneTag: 'مکمل ہوا',
    items: [
      {
        id: 'c-1',
        title: 'خالی پیٹ خون کا ٹیسٹ',
        whenLabel: 'کل · صبح 7:30',
        prepTip: '12 گھنٹے پہلے صرف سادہ پانی',
        done: false,
      },
      {
        id: 'c-2',
        title: 'ہارٹ کلینک وزٹ',
        whenLabel: '15 دسمبر · صبح 10:30',
        prepTip: 'رپورٹ اور فائل ساتھ لے جائیں',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'مریض',
    caregiverLabel: 'خاندان کے افراد',
    takenLabel: 'لی گئی دوائیں',
    nextVisitLabel: 'اگلا چیک اپ',
    copyBtn: 'اپ ڈیٹ کاپی کریں',
    copiedTag: 'کاپی ہو گیا!',
    shareHeader: 'CareBridge اپ ڈیٹ — رمیش نائر',
  },
  ask: {
    placeholder: 'لفظ لکھیں (مثلاً OD، خالی پیٹ)…',
    tapPrompt: '2 مختصر نکات کے لیے ٹیپ کریں:',
    fallbackBullets: [
      'فوری فہرست میں نہیں ملا۔',
      'اپنے ڈاکٹر یا فارماسسٹ سے پوچھیں۔',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = دن میں 1 بار، BD = 2 بار۔',
          'HS = رات سونے سے پہلے۔',
        ],
      },
      {
        id: 'g2',
        term: 'خالی پیٹ ٹیسٹ',
        bullets: [
          '12 گھنٹے کھانا، دودھ یا چائے نہیں۔',
          'سادہ پانی پینا ٹھیک ہے۔',
        ],
      },
      {
        id: 'g3',
        term: 'خون پتلا دوا',
        bullets: [
          'ہارٹ سٹینٹ میں لوتھڑا بننے سے روکتی ہے۔',
          'ڈاکٹر کے مشورے کے بغیر نہ چھوڑیں۔',
        ],
      },
      {
        id: 'g4',
        term: 'نبض چیک کریں',
        bullets: [
          'کچھ گولیاں دل کی دھڑکن کم کرتی ہیں۔',
          'محفوظ نمبر کلینک سے معلوم کریں۔',
        ],
      },
    ],
  },
};
