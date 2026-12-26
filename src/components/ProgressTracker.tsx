import React, { useState } from 'react';
import { Trash2, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import type { SavedEntry, UnitSystem } from '../types/calculator';
import { cmToInches, kgToLbs, roundToOneDecimal } from '../utils/navyFormula';

interface ProgressTrackerProps {
  entries: SavedEntry[];
  unit: UnitSystem;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  entries,
  unit,
  onDeleteEntry,
  onClearAll,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  const lengthUnit = unit === 'metric' ? 'cm' : 'in';
  const weightUnit = unit === 'metric' ? 'kg' : 'lbs';

  // Entries are sorted newest first
  const latest = entries[0];
  const previous = entries[1];
  const delta =
    latest && previous ? roundToOneDecimal(latest.bfp - previous.bfp) : null;

  // Build SVG sparkline points (oldest -> newest)
  const chartEntries = [...entries].slice(0, 12).reverse();

  const formatDate = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  return (
    <section
      aria-label="Local progress tracker"
      className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#E5E2DC]">
        <div>
          <h2 className="text-lg font-bold text-[#1F2937]">Progress History</h2>
          <p className="text-sm text-[#6B7280]">
            Stored only on this device. Compare check-ins over time.
          </p>
        </div>

        {entries.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="min-h-[40px] px-4 py-1.5 rounded-full bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[40px] px-4 py-1.5 rounded-full border border-[#E5E2DC] text-xs font-medium text-[#6B7280] hover:text-[#1F2937] cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[40px] px-4 py-1.5 rounded-full border border-[#E5E2DC] text-xs font-medium text-[#6B7280] hover:text-rose-700 hover:border-rose-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                Clear All
              </button>
            )}
          </div>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-sm font-medium text-[#1F2937]">No saved check-ins yet</p>
          <p className="mt-1 text-sm text-[#6B7280]">
            After calculating your body fat %, tap <span className="font-semibold text-[#1F2937]">Save My Result</span> to track your trend here.
          </p>
        </div>
      ) : (
        <div className="pt-5 space-y-5">
          {/* Trend Summary + Minimal Sparkline */}
          <div className="rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  delta === null
                    ? 'bg-white border border-[#E5E2DC] text-[#6B7280]'
                    : delta < 0
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                      : delta > 0
                        ? 'bg-amber-50 border border-amber-200 text-amber-700'
                        : 'bg-white border border-[#E5E2DC] text-[#6B7280]'
                }`}
              >
                {delta === null || delta === 0 ? (
                  <Minus className="w-5 h-5" />
                ) : delta < 0 ? (
                  <TrendingDown className="w-5 h-5" />
                ) : (
                  <TrendingUp className="w-5 h-5" />
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-[#6B7280]">Latest trend</p>
                {delta === null ? (
                  <p className="text-sm font-semibold text-[#1F2937]">
                    1 check-in saved · Save one more to see your trend
                  </p>
                ) : delta === 0 ? (
                  <p className="text-sm font-semibold text-[#1F2937] tabular-nums">
                    0.0% change since last check
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-[#1F2937] tabular-nums">
                    {delta > 0 ? `+${delta.toFixed(1)}%` : `${delta.toFixed(1)}%`} since last check
                  </p>
                )}
              </div>
            </div>

            {chartEntries.length >= 2 && (
              <div className="w-full sm:w-44 h-12 shrink-0">
                <Sparkline values={chartEntries.map((e) => e.bfp)} />
              </div>
            )}
          </div>

          {/* Saved Entries List */}
          <div className="divide-y divide-[#E5E2DC]">
            {entries.map((entry) => {
              const waistVal =
                unit === 'imperial'
                  ? roundToOneDecimal(cmToInches(entry.waistCm))
                  : entry.waistCm;
              const weightVal =
                entry.weightKg !== null
                  ? unit === 'imperial'
                    ? roundToOneDecimal(kgToLbs(entry.weightKg))
                    : entry.weightKg
                  : null;

              return (
                <div
                  key={entry.id}
                  className="py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-lg font-bold text-[#1F2937] tabular-nums">
                        {entry.bfp.toFixed(1)}%
                      </span>
                      <span className="text-xs text-[#6B7280]">
                        {entry.gender === 'male' ? 'Male' : 'Female'} · {formatDate(entry.date)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6B7280] tabular-nums">
                      Waist: {waistVal.toFixed(1)} {lengthUnit}
                      {weightVal !== null && ` · Weight: ${weightVal.toFixed(1)} ${weightUnit}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={`Delete entry from ${formatDate(entry.date)}`}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#6B7280] hover:text-rose-700 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

const Sparkline: React.FC<{ values: number[] }> = ({ values }) => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const width = 180;
  const height = 44;
  const pad = 6;

  const points = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (width - pad * 2);
    const y = height - pad - ((v - min) / span) * (height - pad * 2);
    return { x, y };
  });

  const pathD = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full overflow-visible"
      aria-label="Body fat percentage trend sparkline"
    >
      <path
        d={pathD}
        fill="none"
        stroke="#0F766E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, idx) => (
        <circle
          key={idx}
          cx={p.x}
          cy={p.y}
          r={idx === points.length - 1 ? 3.5 : 2}
          fill={idx === points.length - 1 ? '#0F766E' : '#FFFFFF'}
          stroke="#0F766E"
          strokeWidth="1.5"
        />
      ))}
      <title>{`Latest: ${values[values.length - 1].toFixed(1)}% (x=${last.x})`}</title>
    </svg>
  );
};
