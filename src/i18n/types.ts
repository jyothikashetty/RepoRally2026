import {
  CheckupReminder,
  ExtractedStep,
  FeatureId,
  GlossaryEntry,
  LanguageCode,
  MedicineItem,
} from '../types/carebridge';

export interface FeatureAboutCopy {
  navLabel: string;
  title: string;
  aboutTwoSentences: string;
}

export interface TranslationDictionary {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  brandName: string;
  languageLabel: string;
  searchLanguage: string;
  pauseAnimation: string;
  resumeAnimation: string;
  backToHome: string;
  safetyBadge: string;
  safetyShort: string;
  home: {
    sentence: string;
    cta: string;
    caption: string;
  };
  aboutLabel: string;
  patientChip: string;
  features: Record<FeatureId, FeatureAboutCopy>;
  reader: {
    uploadBtn: string;
    pastePlaceholder: string;
    simplifyBtn: string;
    viewOriginalBtn: string;
    hideOriginalBtn: string;
    originalSample: string;
    unclearTag: string;
    confirmCheck: string;
    saveBtn: string;
    savedToast: string;
    addedTag: string;
    steps: ExtractedStep[];
  };
  medicines: {
    morning: string;
    afternoon: string;
    night: string;
    takenCountLabel: string;
    markTaken: string;
    takenTag: string;
    doctorCheckTag: string;
    noneLabel: string;
    items: MedicineItem[];
  };
  checkups: {
    callDoctorTag: string;
    normalTag: string;
    callDoctorTitle: string;
    normalTitle: string;
    warningSigns: [string, string, string];
    normalSigns: [string, string];
    upcomingTitle: string;
    markDone: string;
    doneTag: string;
    items: CheckupReminder[];
  };
  family: {
    patientLabel: string;
    caregiverLabel: string;
    takenLabel: string;
    nextVisitLabel: string;
    copyBtn: string;
    copiedTag: string;
    shareHeader: string;
  };
  ask: {
    placeholder: string;
    tapPrompt: string;
    fallbackBullets: [string, string];
    glossary: GlossaryEntry[];
  };
}
