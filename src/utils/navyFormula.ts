import type {
  AceCategoryInfo,
  CalculationResult,
  FormValues,
  Gender,
  UnitSystem,
  ValidationIssue,
} from '../types/calculator';

export const CM_PER_INCH = 2.54;
export const KG_PER_LB = 0.45359237;

export function roundToOneDecimal(val: number): number {
  return Math.round(val * 10) / 10;
}

export function inchesToCm(inches: number): number {
  return inches * CM_PER_INCH;
}

export function cmToInches(cm: number): number {
  return cm / CM_PER_INCH;
}

export function lbsToKg(lbs: number): number {
  return lbs * KG_PER_LB;
}

export function kgToLbs(kg: number): number {
  return kg / KG_PER_LB;
}

export function convertNumericString(
  raw: string,
  factor: number,
  decimals = 1
): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return raw;
  const converted = num * factor;
  const multiplier = Math.pow(10, decimals);
  return String(Math.round(converted * multiplier) / multiplier);
}

export function convertFormValues(
  values: FormValues,
  from: UnitSystem,
  to: UnitSystem
): FormValues {
  if (from === to) return values;
  const lengthFactor = to === 'metric' ? CM_PER_INCH : 1 / CM_PER_INCH;
  const weightFactor = to === 'metric' ? KG_PER_LB : 1 / KG_PER_LB;

  return {
    height: convertNumericString(values.height, lengthFactor, 1),
    neck: convertNumericString(values.neck, lengthFactor, 1),
    waist: convertNumericString(values.waist, lengthFactor, 1),
    hip: convertNumericString(values.hip, lengthFactor, 1),
    weight: convertNumericString(values.weight, weightFactor, 1),
  };
}

export function formatInchesAsFeetAndInches(inchesStr: string): string | null {
  const val = Number(inchesStr);
  if (!Number.isFinite(val) || val <= 0) return null;
  const totalRounded = Math.round(val * 10) / 10;
  const feet = Math.floor(totalRounded / 12);
  const remInches = roundToOneDecimal(totalRounded - feet * 12);
  return `${feet} ft ${remInches} in`;
}

export const ACE_RANGES: Record<Gender, AceCategoryInfo[]> = {
  male: [
    {
      key: 'essential',
      label: 'Essential Fat',
      rangeLabel: '2–5%',
      colorHex: '#0284C7',
      bgClass: 'bg-sky-50',
      textClass: 'text-sky-800',
      borderClass: 'border-sky-200',
      summary: 'Minimum fat needed for normal hormone and organ health.',
    },
    {
      key: 'athletes',
      label: 'Athletes',
      rangeLabel: '6–13%',
      colorHex: '#0F766E',
      bgClass: 'bg-teal-50',
      textClass: 'text-teal-800',
      borderClass: 'border-teal-200',
      summary: 'Typical of competitive endurance and strength athletes.',
    },
    {
      key: 'fitness',
      label: 'Fitness',
      rangeLabel: '14–17%',
      colorHex: '#15803D',
      bgClass: 'bg-emerald-50',
      textClass: 'text-emerald-800',
      borderClass: 'border-emerald-200',
      summary: 'Lean, healthy, and active everyday body composition.',
    },
    {
      key: 'average',
      label: 'Average',
      rangeLabel: '18–24%',
      colorHex: '#B45309',
      bgClass: 'bg-amber-50',
      textClass: 'text-amber-800',
      borderClass: 'border-amber-200',
      summary: 'Common healthy-to-moderate range for adult men.',
    },
    {
      key: 'obese',
      label: 'Obese',
      rangeLabel: '25%+',
      colorHex: '#B91C1C',
      bgClass: 'bg-rose-50',
      textClass: 'text-rose-800',
      borderClass: 'border-rose-200',
      summary: 'Higher body fat linked with greater long-term health risk.',
    },
  ],
  female: [
    {
      key: 'essential',
      label: 'Essential Fat',
      rangeLabel: '10–13%',
      colorHex: '#0284C7',
      bgClass: 'bg-sky-50',
      textClass: 'text-sky-800',
      borderClass: 'border-sky-200',
      summary: 'Minimum fat needed for normal hormone and reproductive health.',
    },
    {
      key: 'athletes',
      label: 'Athletes',
      rangeLabel: '14–20%',
      colorHex: '#0F766E',
      bgClass: 'bg-teal-50',
      textClass: 'text-teal-800',
      borderClass: 'border-teal-200',
      summary: 'Typical of competitive endurance and strength athletes.',
    },
    {
      key: 'fitness',
      label: 'Fitness',
      rangeLabel: '21–24%',
      colorHex: '#15803D',
      bgClass: 'bg-emerald-50',
      textClass: 'text-emerald-800',
      borderClass: 'border-emerald-200',
      summary: 'Lean, healthy, and active everyday body composition.',
    },
    {
      key: 'average',
      label: 'Average',
      rangeLabel: '25–31%',
      colorHex: '#B45309',
      bgClass: 'bg-amber-50',
      textClass: 'text-amber-800',
      borderClass: 'border-amber-200',
      summary: 'Common healthy-to-moderate range for adult women.',
    },
    {
      key: 'obese',
      label: 'Obese',
      rangeLabel: '32%+',
      colorHex: '#B91C1C',
      bgClass: 'bg-rose-50',
      textClass: 'text-rose-800',
      borderClass: 'border-rose-200',
      summary: 'Higher body fat linked with greater long-term health risk.',
    },
  ],
};

export function getAceCategory(bfp: number, gender: Gender): AceCategoryInfo {
  const list = ACE_RANGES[gender];
  if (gender === 'male') {
    if (bfp < 6) return list[0];
    if (bfp < 14) return list[1];
    if (bfp < 18) return list[2];
    if (bfp < 25) return list[3];
    return list[4];
  } else {
    if (bfp < 14) return list[0];
    if (bfp < 21) return list[1];
    if (bfp < 25) return list[2];
    if (bfp < 32) return list[3];
    return list[4];
  }
}

export function validateAndCompute(
  values: FormValues,
  gender: Gender,
  unit: UnitSystem
): { result: CalculationResult | null; issue: ValidationIssue | null } {
  const hRaw = values.height.trim();
  const nRaw = values.neck.trim();
  const wRaw = values.waist.trim();
  const hipRaw = values.hip.trim();
  const wtRaw = values.weight.trim();

  if (!hRaw || !nRaw || !wRaw || (gender === 'female' && !hipRaw)) {
    return {
      result: null,
      issue: {
        field: 'general',
        message:
          gender === 'female'
            ? 'Please fill in your height, neck, waist, and hip sizes first.'
            : 'Please fill in your height, neck, and waist sizes first.',
      },
    };
  }

  const heightNum = Number(hRaw);
  const neckNum = Number(nRaw);
  const waistNum = Number(wRaw);
  const hipNum = gender === 'female' ? Number(hipRaw) : 0;
  const weightNum = wtRaw ? Number(wtRaw) : null;

  if (!Number.isFinite(heightNum) || heightNum <= 0) {
    return {
      result: null,
      issue: {
        field: 'height',
        message: 'Please type a valid number bigger than 0 for height.',
      },
    };
  }

  if (!Number.isFinite(neckNum) || neckNum <= 0) {
    return {
      result: null,
      issue: {
        field: 'neck',
        message: 'Please type a valid number bigger than 0 for neck size.',
      },
    };
  }

  if (!Number.isFinite(waistNum) || waistNum <= 0) {
    return {
      result: null,
      issue: {
        field: 'waist',
        message: 'Please type a valid number bigger than 0 for waist size.',
      },
    };
  }

  if (gender === 'female' && (!Number.isFinite(hipNum) || hipNum <= 0)) {
    return {
      result: null,
      issue: {
        field: 'hip',
        message: 'Please type a valid number bigger than 0 for hip size.',
      },
    };
  }

  if (weightNum !== null && (!Number.isFinite(weightNum) || weightNum <= 0)) {
    return {
      result: null,
      issue: {
        field: 'weight',
        message: 'Weight must be bigger than 0, or you can leave it empty.',
      },
    };
  }

  const heightCm = unit === 'imperial' ? inchesToCm(heightNum) : heightNum;
  const neckCm = unit === 'imperial' ? inchesToCm(neckNum) : neckNum;
  const waistCm = unit === 'imperial' ? inchesToCm(waistNum) : waistNum;
  const hipCm = unit === 'imperial' ? inchesToCm(hipNum) : hipNum;
  const weightKg =
    weightNum !== null
      ? unit === 'imperial'
        ? lbsToKg(weightNum)
        : weightNum
      : null;

  // Gentle realistic human-range checks
  if (heightCm < 100 || heightCm > 250) {
    return {
      result: null,
      issue: {
        field: 'height',
        message:
          unit === 'metric'
            ? 'That height seems too small or too big. Try a number between 100 cm and 250 cm.'
            : 'That height seems too small or too big. Try total inches between 39 in and 98 in.',
      },
    };
  }

  if (neckCm < 20 || neckCm > 80) {
    return {
      result: null,
      issue: {
        field: 'neck',
        message:
          unit === 'metric'
            ? 'Neck size looks unusual. Make sure you typed cm (usually 20 to 80 cm).'
            : 'Neck size looks unusual. Make sure you typed inches (usually 8 to 31 in).',
      },
    };
  }

  if (waistCm < 40 || waistCm > 200) {
    return {
      result: null,
      issue: {
        field: 'waist',
        message:
          unit === 'metric'
            ? 'Waist size looks unusual. Please check your tape number in cm.'
            : 'Waist size looks unusual. Please check your tape number in inches.',
      },
    };
  }

  if (gender === 'female' && (hipCm < 50 || hipCm > 220)) {
    return {
      result: null,
      issue: {
        field: 'hip',
        message:
          unit === 'metric'
            ? 'Hip size looks unusual. Please check your tape number in cm.'
            : 'Hip size looks unusual. Please check your tape number in inches.',
      },
    };
  }

  if (weightKg !== null && (weightKg < 25 || weightKg > 300)) {
    return {
      result: null,
      issue: {
        field: 'weight',
        message:
          unit === 'metric'
            ? 'Weight looks unusual. Try between 25 kg and 300 kg, or leave it empty.'
            : 'Weight looks unusual. Try between 55 lbs and 660 lbs, or leave it empty.',
      },
    };
  }

  // Domain validation for log10
  if (gender === 'male' && waistCm <= neckCm) {
    return {
      result: null,
      issue: {
        field: 'waist',
        message:
          'Your waist size must be bigger than your neck size. Please check both numbers.',
      },
    };
  }

  if (gender === 'female' && waistCm + hipCm <= neckCm) {
    return {
      result: null,
      issue: {
        field: 'waist',
        message:
          'Your waist + hip size must be bigger than your neck size. Please check your numbers.',
      },
    };
  }

  // Exact US Navy Method Formula
  let denominator: number;
  if (gender === 'male') {
    denominator =
      1.0324 -
      0.19077 * Math.log10(waistCm - neckCm) +
      0.15456 * Math.log10(heightCm);
  } else {
    denominator =
      1.29579 -
      0.35004 * Math.log10(waistCm + hipCm - neckCm) +
      0.221 * Math.log10(heightCm);
  }

  if (!Number.isFinite(denominator) || denominator <= 0) {
    return {
      result: null,
      issue: {
        field: 'general',
        message:
          'Those numbers look too extreme to calculate. Please check each tape number again.',
      },
    };
  }

  const rawBfp = 495 / denominator - 450;
  if (!Number.isFinite(rawBfp)) {
    return {
      result: null,
      issue: {
        field: 'general',
        message: 'Could not calculate with those numbers. Please check what you typed.',
      },
    };
  }

  // Safely clamp between 2% and 65% with 1 decimal place
  const clampedBfp = Math.min(65, Math.max(2, rawBfp));
  const bfp = roundToOneDecimal(clampedBfp);
  const category = getAceCategory(bfp, gender);

  let fatMassKg: number | null = null;
  let leanMassKg: number | null = null;
  if (weightKg !== null) {
    fatMassKg = roundToOneDecimal(weightKg * (bfp / 100));
    leanMassKg = roundToOneDecimal(weightKg - fatMassKg);
  }

  const insight = buildPlainEnglishInsight(bfp, gender, category, weightKg, unit);

  return {
    result: {
      bfp,
      category,
      insight,
      fatMassKg,
      leanMassKg,
      waistCm: roundToOneDecimal(waistCm),
      weightKg: weightKg !== null ? roundToOneDecimal(weightKg) : null,
    },
    issue: null,
  };
}

function buildPlainEnglishInsight(
  bfp: number,
  gender: Gender,
  category: AceCategoryInfo,
  weightKg: number | null,
  unit: UnitSystem
): string {
  const fitnessUpper = gender === 'male' ? 17 : 24;
  const essentialLower = gender === 'male' ? 2 : 10;

  if (bfp < essentialLower) {
    return 'Your estimate is below the typical essential fat level. Very low body fat can affect energy and hormone health—double-check your tape numbers or talk with a doctor if this is unintentional.';
  }

  if (category.key === 'essential') {
    return `You are in the ${category.label} range. This is very lean and close to the minimum body fat your body needs to run smoothly.`;
  }

  if (category.key === 'athletes' || category.key === 'fitness') {
    return `You are in the ${category.label} range—a healthy, active spot. Keeping up regular movement and balanced meals helps hold this steady.`;
  }

  // Average or Obese: calculate fat loss needed to reach Fitness range if weight provided
  if (weightKg !== null && bfp > fitnessUpper) {
    const leanMassKg = weightKg * (1 - bfp / 100);
    const targetWeightKg = leanMassKg / (1 - fitnessUpper / 100);
    const deltaKg = Math.max(0.1, weightKg - targetWeightKg);
    const displayDelta =
      unit === 'imperial'
        ? `${roundToOneDecimal(kgToLbs(deltaKg))} lbs`
        : `${roundToOneDecimal(deltaKg)} kg`;

    return `You are in the ${category.label} range. Losing about ${displayDelta} of fat (while keeping your muscle) would move you into the Fitness range.`;
  }

  return `You are in the ${category.label} range. Adding your weight above will show how many ${
    unit === 'imperial' ? 'pounds' : 'kilograms'
  } of fat loss would move you into the Fitness range.`;
}
