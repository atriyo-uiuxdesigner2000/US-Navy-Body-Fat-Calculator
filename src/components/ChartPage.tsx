import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/calculator';
import { ACE_RANGES } from '../utils/navyFormula';

interface ChartPageProps {
  onNavigate: (path: RoutePath) => void;
}

export const ChartPage: React.FC<ChartPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Men ACE Chart */}
        <article className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E2DC]">
            <div>
              <h2 className="text-lg font-bold text-[#1F2937]">Men’s Body Fat Chart</h2>
              <p className="text-sm text-[#6B7280]">ACE Standard Ranges</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/men')}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#0F766E]/10 text-[#0F766E] text-xs font-semibold hover:bg-[#0F766E]/15 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Calculate for Men
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E2DC] text-xs font-semibold text-[#6B7280]">
                  <th className="py-2.5 pr-3">Category</th>
                  <th className="py-2.5 px-3">Body Fat %</th>
                  <th className="py-2.5 pl-3">What it means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC] text-sm">
                {ACE_RANGES.male.map((row) => (
                  <tr key={row.key}>
                    <td className="py-3 pr-3 font-semibold text-[#1F2937] whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: row.colorHex }}
                          aria-hidden="true"
                        />
                        {row.label}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-[#1F2937] tabular-nums whitespace-nowrap">
                      {row.rangeLabel}
                    </td>
                    <td className="py-3 pl-3 text-[#6B7280] leading-snug">
                      {row.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Women ACE Chart */}
        <article className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E2DC]">
            <div>
              <h2 className="text-lg font-bold text-[#1F2937]">Women’s Body Fat Chart</h2>
              <p className="text-sm text-[#6B7280]">ACE Standard Ranges</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/women')}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#0F766E]/10 text-[#0F766E] text-xs font-semibold hover:bg-[#0F766E]/15 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Calculate for Women
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E2DC] text-xs font-semibold text-[#6B7280]">
                  <th className="py-2.5 pr-3">Category</th>
                  <th className="py-2.5 px-3">Body Fat %</th>
                  <th className="py-2.5 pl-3">What it means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC] text-sm">
                {ACE_RANGES.female.map((row) => (
                  <tr key={row.key}>
                    <td className="py-3 pr-3 font-semibold text-[#1F2937] whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: row.colorHex }}
                          aria-hidden="true"
                        />
                        {row.label}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-[#1F2937] tabular-nums whitespace-nowrap">
                      {row.rangeLabel}
                    </td>
                    <td className="py-3 pl-3 text-[#6B7280] leading-snug">
                      {row.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>

      {/* Plain-English Guide + CTA */}
      <section className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-lg font-bold text-[#1F2937]">
            Why are women’s healthy body fat numbers higher than men’s?
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
            Women carry more essential fat to support normal hormone health and reproduction (10–13% vs. 2–5% for men). Because of this, a woman at 22% body fat and a man at 15% body fat are both right in the middle of the healthy Fitness range.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Open Calculator
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
