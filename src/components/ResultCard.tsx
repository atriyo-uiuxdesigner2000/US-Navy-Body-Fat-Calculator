import React from 'react';
import { Bookmark, Check } from 'lucide-react';
import type { CalculationResult, Gender, UnitSystem } from '../types/calculator';
import { kgToLbs, roundToOneDecimal } from '../utils/navyFormula';
import { BodyFatGauge } from './BodyFatGauge';

interface ResultCardProps {
  result: CalculationResult | null;
  gender: Gender;
  unit: UnitSystem;
  justSaved: boolean;
  onSaveResult: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  result,
  gender,
  unit,
  justSaved,
  onSaveResult,
}) => {
  if (!result) {
    return (
      <section
        aria-label="Calculation results"
        className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-8 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)] flex flex-col justify-center min-h-[320px]"
      >
        <div className="max-w-sm">
          <p className="text-sm font-medium text-[#0F766E]">Ready when you are</p>
          <h2 className="mt-1.5 text-xl font-bold text-[#1F2937]">
            Your body fat estimate will appear here
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
            Enter your height, neck, and waist{gender === 'female' ? ', plus your hip size' : ''}—then tap{' '}
            <span className="font-semibold text-[#1F2937]">Calculate Body Fat</span>. Tap any{' '}
            <span className="font-semibold text-[#1F2937]">?</span> button for a quick diagram on where to place the tape.
          </p>
        </div>
      </section>
    );
  }

  const weightUnit = unit === 'metric' ? 'kg' : 'lbs';
  const displayFatMass =
    result.fatMassKg !== null
      ? unit === 'imperial'
        ? roundToOneDecimal(kgToLbs(result.fatMassKg))
        : result.fatMassKg
      : null;
  const displayLeanMass =
    result.leanMassKg !== null
      ? unit === 'imperial'
        ? roundToOneDecimal(kgToLbs(result.leanMassKg))
        : result.leanMassKg
      : null;

  const leanPercent = roundToOneDecimal(100 - result.bfp);

  return (
    <section
      aria-label="Calculation results"
      className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)] space-y-6"
    >
      {/* Top Output Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#6B7280]">
            Estimated Body Fat ({gender === 'male' ? 'Men' : 'Women'})
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tight text-[#1F2937] tabular-nums">
              {result.bfp.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* ACE Standard Category Indicator (Explicit text + tint, never hue-only) */}
        <div
          className={`inline-flex items-center gap-2.5 rounded-2xl border px-4 py-2 ${result.category.bgClass} ${result.category.borderClass}`}
        >
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: result.category.colorHex }}
            aria-hidden="true"
          />
          <div className="text-left">
            <p className={`text-sm font-semibold leading-tight ${result.category.textClass}`}>
              {result.category.label}
            </p>
            <p className="text-xs text-[#6B7280] tabular-nums">
              ACE: {result.category.rangeLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Visual Horizontal Gauge */}
      <BodyFatGauge bfp={result.bfp} gender={gender} />

      {/* Plain-English Actionable Insight */}
      <div className="rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] p-4">
        <p className="text-sm leading-relaxed text-[#1F2937]">{result.insight}</p>
      </div>

      {/* Fat Mass vs. Lean Body Mass Breakdown (when weight is entered) */}
      {displayFatMass !== null && displayLeanMass !== null && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between text-xs font-medium text-[#6B7280]">
            <span>Body composition breakdown</span>
            <span className="tabular-nums">
              {result.bfp.toFixed(1)}% fat · {leanPercent.toFixed(1)}% lean
            </span>
          </div>

          <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#F3F1EC]">
            <div
              style={{ width: `${result.bfp}%` }}
              className="bg-amber-500 h-full"
              title={`Fat mass: ${displayFatMass} ${weightUnit}`}
            />
            <div
              style={{ width: `${leanPercent}%` }}
              className="bg-[#0F766E] h-full"
              title={`Lean mass: ${displayLeanMass} ${weightUnit}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#E5E2DC] px-4 py-3">
              <p className="text-xs text-[#6B7280]">Fat Mass</p>
              <p className="mt-0.5 text-xl font-bold text-[#1F2937] tabular-nums">
                {displayFatMass.toFixed(1)}{' '}
                <span className="text-sm font-medium text-[#6B7280]">{weightUnit}</span>
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E2DC] px-4 py-3">
              <p className="text-xs text-[#6B7280]">Lean Body Mass</p>
              <p className="mt-0.5 text-xl font-bold text-[#1F2937] tabular-nums">
                {displayLeanMass.toFixed(1)}{' '}
                <span className="text-sm font-medium text-[#6B7280]">{weightUnit}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Save My Result CTA */}
      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#E5E2DC]">
        <p className="text-xs text-[#6B7280] pt-3 sm:pt-4">
          Saved privately on this browser—no account needed.
        </p>
        <button
          type="button"
          onClick={onSaveResult}
          className={`mt-1 sm:mt-4 min-h-[44px] px-5 py-2.5 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            justSaved
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-[#1F2937] hover:bg-[#111827] text-white'
          }`}
        >
          {justSaved ? (
            <>
              <Check className="w-4 h-4" />
              Saved to History
            </>
          ) : (
            <>
              <Bookmark className="w-4 h-4" />
              Save My Result
            </>
          )}
        </button>
      </div>
    </section>
  );
};
