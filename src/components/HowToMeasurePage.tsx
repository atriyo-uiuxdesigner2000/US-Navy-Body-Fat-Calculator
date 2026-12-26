import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/calculator';
import { COMMON_MISTAKES } from '../data/seoPages';
import { TapeGuideDiagram } from './TapeGuideDiagram';

interface HowToMeasurePageProps {
  onNavigate: (path: RoutePath) => void;
}

export const HowToMeasurePage: React.FC<HowToMeasurePageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="space-y-6">
      {/* 4 Visual Step-by-Step Diagrams */}
      <section className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">
              Step-by-Step Tape Placement
            </h2>
            <p className="text-sm text-[#6B7280]">
              Use a flexible cloth or vinyl tailor’s tape measure on bare skin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Go to Calculator
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TapeGuideDiagram part="neck" />
          <TapeGuideDiagram part="waist-male" />
          <TapeGuideDiagram part="waist-female" />
          <TapeGuideDiagram part="hip" />
        </div>
      </section>

      {/* Common Mistakes to Avoid */}
      <section className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-[#1F2937]">
          4 Common Mistakes That Skew Your Result
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {COMMON_MISTAKES.map((item, idx) => (
            <article
              key={item.title}
              className="rounded-xl bg-[#F8F7F4] border border-[#E5E2DC] p-4"
            >
              <h3 className="text-sm font-bold text-[#1F2937]">
                {idx + 1}. {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                {item.fix}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
