import React, { useState } from 'react';
import { HelpCircle, RotateCcw } from 'lucide-react';
import type { FormValues, Gender, UnitSystem, ValidationIssue } from '../types/calculator';
import { formatInchesAsFeetAndInches } from '../utils/navyFormula';
import { TapeGuideDiagram, type GuidePart } from './TapeGuideDiagram';

interface CalculatorCardProps {
  gender: Gender;
  unit: UnitSystem;
  values: FormValues;
  issue: ValidationIssue | null;
  showValidation: boolean;
  onGenderChange: (gender: Gender) => void;
  onUnitChange: (unit: UnitSystem) => void;
  onFieldChange: (field: keyof FormValues, value: string) => void;
  onCalculate: () => void;
  onFillSample: () => void;
  onReset: () => void;
}

export const CalculatorCard: React.FC<CalculatorCardProps> = ({
  gender,
  unit,
  values,
  issue,
  showValidation,
  onGenderChange,
  onUnitChange,
  onFieldChange,
  onCalculate,
  onFillSample,
  onReset,
}) => {
  const [openGuide, setOpenGuide] = useState<'neck' | 'waist' | 'hip' | null>(null);

  const lengthUnit = unit === 'metric' ? 'cm' : 'in';
  const weightUnit = unit === 'metric' ? 'kg' : 'lbs';

  const heightFeetNote =
    unit === 'imperial' ? formatInchesAsFeetAndInches(values.height) : null;

  const toggleGuide = (part: 'neck' | 'waist' | 'hip') => {
    setOpenGuide((prev) => (prev === part ? null : part));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate();
  };

  const waistGuidePart: GuidePart =
    gender === 'male' ? 'waist-male' : 'waist-female';

  const hasAnyValue = Object.values(values).some((v) => v.trim().length > 0);

  return (
    <section
      aria-label="Body fat calculator inputs"
      className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)]"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Top Row: Gender Switch & Smart Unit Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Gender Segmented Pill Toggle */}
          <div
            role="group"
            aria-label="Choose Male or Female"
            className="inline-flex rounded-full bg-[#F3F1EC] p-1 border border-[#E5E2DC]"
          >
            <button
              type="button"
              onClick={() => onGenderChange('male')}
              className={`min-h-[40px] px-5 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'male'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              Male
            </button>
            <button
              type="button"
              onClick={() => onGenderChange('female')}
              className={`min-h-[40px] px-5 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'female'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              Female
            </button>
          </div>

          {/* Smart Unit Toggle (No Data Loss) */}
          <div
            role="group"
            aria-label="Choose cm and kg or inches and pounds"
            className="inline-flex rounded-full bg-[#F3F1EC] p-1 border border-[#E5E2DC] self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => onUnitChange('metric')}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                unit === 'metric'
                  ? 'bg-white text-[#1F2937] shadow-xs border border-[#E5E2DC]'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              cm & kg
            </button>
            <button
              type="button"
              onClick={() => onUnitChange('imperial')}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                unit === 'imperial'
                  ? 'bg-white text-[#1F2937] shadow-xs border border-[#E5E2DC]'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              inches & lbs
            </button>
          </div>
        </div>

        {/* Height Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="input-height"
              className="text-sm font-semibold text-[#1F2937]"
            >
              Height
            </label>
            {heightFeetNote ? (
              <span className="text-xs text-[#6B7280] tabular-nums">
                That is {heightFeetNote}
              </span>
            ) : (
              <span className="text-xs text-[#6B7280]">How tall you are</span>
            )}
          </div>
          <div className="relative">
            <input
              id="input-height"
              type="number"
              inputMode="decimal"
              step="0.1"
              min="0"
              placeholder={unit === 'metric' ? 'e.g. 178' : 'e.g. 70'}
              value={values.height}
              onChange={(e) => onFieldChange('height', e.target.value)}
              className="w-full min-h-[48px] rounded-2xl border border-[#E5E2DC] bg-[#F8F7F4]/60 px-4 pr-14 text-base font-medium tabular-nums text-[#1F2937] placeholder:text-[#6B7280]/60 focus:bg-white focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-colors"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6B7280]">
              {lengthUnit}
            </span>
          </div>
        </div>

        {/* Neck Input + Inline Guide */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="input-neck"
                className="text-sm font-semibold text-[#1F2937]"
              >
                Neck size
              </label>
              <button
                type="button"
                onClick={() => toggleGuide('neck')}
                aria-expanded={openGuide === 'neck'}
                aria-label="Show picture guide for neck"
                className={`min-h-[44px] min-w-[44px] -my-2 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  openGuide === 'neck'
                    ? 'text-[#0F766E] bg-[#0F766E]/10'
                    : 'text-[#6B7280] hover:text-[#0F766E]'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs text-[#6B7280]">Just below throat bump</span>
          </div>
          <div className="relative">
            <input
              id="input-neck"
              type="number"
              inputMode="decimal"
              step="0.1"
              min="0"
              placeholder={unit === 'metric' ? 'e.g. 38' : 'e.g. 15'}
              value={values.neck}
              onChange={(e) => onFieldChange('neck', e.target.value)}
              className="w-full min-h-[48px] rounded-2xl border border-[#E5E2DC] bg-[#F8F7F4]/60 px-4 pr-14 text-base font-medium tabular-nums text-[#1F2937] placeholder:text-[#6B7280]/60 focus:bg-white focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-colors"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6B7280]">
              {lengthUnit}
            </span>
          </div>
          {openGuide === 'neck' && (
            <div className="mt-2.5">
              <TapeGuideDiagram part="neck" compact />
            </div>
          )}
        </div>

        {/* Waist Input + Inline Guide */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="input-waist"
                className="text-sm font-semibold text-[#1F2937]"
              >
                Waist size
              </label>
              <button
                type="button"
                onClick={() => toggleGuide('waist')}
                aria-expanded={openGuide === 'waist'}
                aria-label="Show picture guide for waist"
                className={`min-h-[44px] min-w-[44px] -my-2 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  openGuide === 'waist'
                    ? 'text-[#0F766E] bg-[#0F766E]/10'
                    : 'text-[#6B7280] hover:text-[#0F766E]'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs text-[#6B7280]">
              {gender === 'male' ? 'Over your belly button' : 'Thinnest part of waist'}
            </span>
          </div>
          <div className="relative">
            <input
              id="input-waist"
              type="number"
              inputMode="decimal"
              step="0.1"
              min="0"
              placeholder={
                unit === 'metric'
                  ? gender === 'male'
                    ? 'e.g. 86'
                    : 'e.g. 72'
                  : gender === 'male'
                    ? 'e.g. 34'
                    : 'e.g. 28.5'
              }
              value={values.waist}
              onChange={(e) => onFieldChange('waist', e.target.value)}
              className="w-full min-h-[48px] rounded-2xl border border-[#E5E2DC] bg-[#F8F7F4]/60 px-4 pr-14 text-base font-medium tabular-nums text-[#1F2937] placeholder:text-[#6B7280]/60 focus:bg-white focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-colors"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6B7280]">
              {lengthUnit}
            </span>
          </div>
          {openGuide === 'waist' && (
            <div className="mt-2.5">
              <TapeGuideDiagram part={waistGuidePart} compact />
            </div>
          )}
        </div>

        {/* Hip Input (Female only) */}
        {gender === 'female' && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <label
                  htmlFor="input-hip"
                  className="text-sm font-semibold text-[#1F2937]"
                >
                  Hip size
                </label>
                <button
                  type="button"
                  onClick={() => toggleGuide('hip')}
                  aria-expanded={openGuide === 'hip'}
                  aria-label="Show picture guide for hips"
                  className={`min-h-[44px] min-w-[44px] -my-2 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                    openGuide === 'hip'
                      ? 'text-[#0F766E] bg-[#0F766E]/10'
                      : 'text-[#6B7280] hover:text-[#0F766E]'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-[#6B7280]">Widest part of hips</span>
            </div>
            <div className="relative">
              <input
                id="input-hip"
                type="number"
                inputMode="decimal"
                step="0.1"
                min="0"
                placeholder={unit === 'metric' ? 'e.g. 98' : 'e.g. 38.5'}
                value={values.hip}
                onChange={(e) => onFieldChange('hip', e.target.value)}
                className="w-full min-h-[48px] rounded-2xl border border-[#E5E2DC] bg-[#F8F7F4]/60 px-4 pr-14 text-base font-medium tabular-nums text-[#1F2937] placeholder:text-[#6B7280]/60 focus:bg-white focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-colors"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6B7280]">
                {lengthUnit}
              </span>
            </div>
            {openGuide === 'hip' && (
              <div className="mt-2.5">
                <TapeGuideDiagram part="hip" compact />
              </div>
            )}
          </div>
        )}

        {/* Optional Weight Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="input-weight"
              className="text-sm font-semibold text-[#1F2937]"
            >
              Your weight <span className="font-normal text-[#6B7280]">(optional)</span>
            </label>
            <span className="text-xs text-[#6B7280]">Shows fat vs. muscle</span>
          </div>
          <div className="relative">
            <input
              id="input-weight"
              type="number"
              inputMode="decimal"
              step="0.1"
              min="0"
              placeholder={unit === 'metric' ? 'e.g. 76' : 'e.g. 168'}
              value={values.weight}
              onChange={(e) => onFieldChange('weight', e.target.value)}
              className="w-full min-h-[48px] rounded-2xl border border-[#E5E2DC] bg-[#F8F7F4]/60 px-4 pr-14 text-base font-medium tabular-nums text-[#1F2937] placeholder:text-[#6B7280]/60 focus:bg-white focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-colors"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6B7280]">
              {weightUnit}
            </span>
          </div>
        </div>

        {/* Real-Time Gentle Validation Helper */}
        {showValidation && issue && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            {issue.message}
          </div>
        )}

        {/* Primary Calculate CTA & Quiet Secondary Controls */}
        <div className="pt-1 space-y-3">
          <button
            type="submit"
            className="w-full min-h-[52px] rounded-full bg-[#0F766E] hover:bg-[#0D665F] active:scale-[0.99] text-white font-semibold text-base transition-all cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            Calculate Body Fat
          </button>

          <div className="flex items-center justify-between text-xs text-[#6B7280]">
            <button
              type="button"
              onClick={onFillSample}
              className="min-h-[36px] px-2 -ml-2 font-medium text-[#0F766E] hover:underline cursor-pointer"
            >
              Try an example
            </button>

            {hasAnyValue && (
              <button
                type="button"
                onClick={onReset}
                className="min-h-[36px] px-2 -mr-2 inline-flex items-center gap-1.5 font-medium text-[#6B7280] hover:text-[#1F2937] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear all
              </button>
            )}
          </div>
        </div>
      </form>
    </section>
  );
};
