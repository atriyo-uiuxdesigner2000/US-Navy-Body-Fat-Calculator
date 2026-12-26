import React from 'react';
import type { Gender } from '../types/calculator';
import { ACE_RANGES } from '../utils/navyFormula';

interface BodyFatGaugeProps {
  bfp: number;
  gender: Gender;
}

const MAX_DISPLAY_BFP = 45;
const MIN_DISPLAY_BFP = 2;

export const BodyFatGauge: React.FC<BodyFatGaugeProps> = ({ bfp, gender }) => {
  const ranges = ACE_RANGES[gender];

  // Build proportional segment widths along [2% .. 45%]
  const boundaries =
    gender === 'male'
      ? [
          { label: 'Essential', start: 2, end: 6, color: '#0284C7' },
          { label: 'Athletes', start: 6, end: 14, color: '#0F766E' },
          { label: 'Fitness', start: 14, end: 18, color: '#15803D' },
          { label: 'Average', start: 18, end: 25, color: '#D97706' },
          { label: 'Obese', start: 25, end: MAX_DISPLAY_BFP, color: '#DC2626' },
        ]
      : [
          { label: 'Essential', start: 2, end: 14, color: '#0284C7' },
          { label: 'Athletes', start: 14, end: 21, color: '#0F766E' },
          { label: 'Fitness', start: 21, end: 25, color: '#15803D' },
          { label: 'Average', start: 25, end: 32, color: '#D97706' },
          { label: 'Obese', start: 32, end: MAX_DISPLAY_BFP, color: '#DC2626' },
        ];

  const totalSpan = MAX_DISPLAY_BFP - MIN_DISPLAY_BFP;
  const clampedForPin = Math.min(MAX_DISPLAY_BFP, Math.max(MIN_DISPLAY_BFP, bfp));
  const pinPercent = ((clampedForPin - MIN_DISPLAY_BFP) / totalSpan) * 100;

  return (
    <div className="w-full pt-5 pb-1">
      <div className="relative">
        {/* Marker Pin */}
        <div
          className="absolute -top-6 -translate-x-1/2 flex flex-col items-center transition-transform duration-200"
          style={{ left: `${pinPercent}%` }}
        >
          <span className="text-xs font-semibold tabular-nums text-[#1F2937] bg-white border border-[#E5E2DC] rounded-md px-1.5 py-0.5 shadow-xs whitespace-nowrap">
            {bfp.toFixed(1)}%
          </span>
          <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-[#1F2937]" />
        </div>

        {/* Color segments */}
        <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#E5E2DC]">
          {boundaries.map((seg, idx) => {
            const widthPct = ((seg.end - seg.start) / totalSpan) * 100;
            return (
              <div
                key={seg.label}
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: seg.color,
                }}
                className={idx < boundaries.length - 1 ? 'border-r border-white/60' : ''}
                title={`${seg.label}`}
              />
            );
          })}
        </div>

        {/* Pin vertical tick inside bar */}
        <div
          className="absolute top-0 h-3.5 w-0.5 bg-[#1F2937] -translate-x-1/2 pointer-events-none"
          style={{ left: `${pinPercent}%` }}
        />
      </div>

      {/* Category labels underneath */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#6B7280] tabular-nums gap-1">
        {ranges.map((r) => (
          <div key={r.key} className="text-center flex-1 min-w-0">
            <p className="font-medium text-[#1F2937] truncate">{r.label}</p>
            <p className="truncate">{r.rangeLabel}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
