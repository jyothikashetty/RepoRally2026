export type LanguageCode =
  | 'en'
  | 'hi'
  | 'te'
  | 'ta'
  | 'kn'
  | 'ml'
  | 'mr'
  | 'bn'
  | 'gu'
  | 'pa'
  | 'ur'
  | 'or'
  | 'as'
  | 'es'
  | 'fr'
  | 'de'
  | 'ar'
  | 'pt'
  | 'ru'
  | 'ja'
  | 'ko'
  | 'zh'
  | 'vi'
  | 'th'
  | 'id'
  | 'sw';

export type FeatureId = 'reader' | 'medicines' | 'checkups' | 'family' | 'ask';

export type TimeOfDay = 'morning' | 'afternoon' | 'night';

export interface MedicineItem {
  id: string;
  timeOfDay: TimeOfDay;
  name: string;
  shortRule: string;
  taken: boolean;
  needsDoctorCheck?: boolean;
}

export interface ExtractedStep {
  id: string;
  timeOfDay: TimeOfDay;
  name: string;
  shortRule: string;
  unclear?: boolean;
  addedToSchedule: boolean;
}

export interface CheckupReminder {
  id: string;
  title: string;
  whenLabel: string;
  prepTip: string;
  done: boolean;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  bullets: [string, string];
}
