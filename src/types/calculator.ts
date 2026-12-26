export type Gender = 'male' | 'female';

export type UnitSystem = 'metric' | 'imperial';

export type RoutePath =
  | '/'
  | '/men'
  | '/women'
  | '/chart'
  | '/how-to-measure'
  | '/about'
  | '/privacy-policy'
  | '/terms'
  | '/contact';

export type AceCategoryKey = 'essential' | 'athletes' | 'fitness' | 'average' | 'obese';

export interface FormValues {
  height: string;
  neck: string;
  waist: string;
  hip: string;
  weight: string;
}

export interface AceCategoryInfo {
  key: AceCategoryKey;
  label: string;
  rangeLabel: string;
  colorHex: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  summary: string;
}

export interface CalculationResult {
  bfp: number;
  category: AceCategoryInfo;
  insight: string;
  fatMassKg: number | null;
  leanMassKg: number | null;
  waistCm: number;
  weightKg: number | null;
}

export interface ValidationIssue {
  field?: keyof FormValues | 'general';
  message: string;
}

export interface SavedEntry {
  id: string;
  date: string; // ISO string
  gender: Gender;
  bfp: number;
  waistCm: number;
  weightKg: number | null;
}
