import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/calculator';
import { ACE_RANGES } from '../utils/navyFormula';
import { HOME_FAQS, MEN_TIPS, WOMEN_TIPS } from '../data/seoPages';

interface SeoContentSectionProps {
  route: '/' | '/men' | '/women';
  onNavigate: (path: RoutePath) => void;
}

export const SeoContentSection: React.FC<SeoContentSectionProps> = ({
  route,
  onNavigate,
}) => {
  if (route === '/men' || route === '/women') {
    const isMen = route === '/men';
    const ranges = isMen ? ACE_RANGES.male : ACE_RANGES.female;
    const tips = isMen ? MEN_TIPS : WOMEN_TIPS;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gender-Specific ACE Quick Chart */}
        <section className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5E2DC]">
            <h2 className="text-lg font-bold text-[#1F2937]">
              {isMen ? 'Men’s ACE Body Fat Ranges' : 'Women’s ACE Body Fat Ranges'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/chart')}
              className="text-xs font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              Full chart
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="mt-3 divide-y divide-[#E5E2DC]">
            {ranges.map((r) => (
              <div key={r.key} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: r.colorHex }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-[#1F2937]">{r.label}</span>
                </div>
                <span className="text-sm font-semibold text-[#1F2937] tabular-nums">
                  {r.rangeLabel}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Gender-Specific Measurement Tips */}
        <section className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5E2DC]">
            <h2 className="text-lg font-bold text-[#1F2937]">
              {isMen ? 'Tips for Men’s Tape Measurements' : 'Tips for Women’s Tape Measurements'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/how-to-measure')}
              className="text-xs font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              Visual guide
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <ul className="space-y-3">
            {tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[#1F2937]">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {i + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  // Home '/' SEO content: How it Works + Quick Tips (left) and Plain-English FAQ (right)
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-6">
        <section className="h-fit bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)] space-y-4">
          <h2 className="text-lg font-bold text-[#1F2937]">
            How the US Navy Method Works
          </h2>
          <p className="text-sm leading-relaxed text-[#6B7280]">
            Developed by researchers at the Naval Health Research Center, the US Navy formula estimates body fat from simple body circumferences and height.
          </p>
          <p className="text-sm leading-relaxed text-[#6B7280]">
            Comparing your waist (and hips for women) against your neck width gives a reliable picture of how much extra fat your body stores around the midsection—without expensive scans or pinching calipers.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/how-to-measure')}
              className="min-h-[40px] px-4 py-2 rounded-full border border-[#E5E2DC] bg-[#F8F7F4] hover:border-[#0F766E] text-xs font-semibold text-[#1F2937] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              See tape diagrams
              <ArrowRight className="w-3.5 h-3.5 text-[#0F766E]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/chart')}
              className="min-h-[40px] px-4 py-2 rounded-full border border-[#E5E2DC] bg-[#F8F7F4] hover:border-[#0F766E] text-xs font-semibold text-[#1F2937] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              View ACE body fat chart
              <ArrowRight className="w-3.5 h-3.5 text-[#0F766E]" />
            </button>
          </div>
        </section>

        <section className="h-fit bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)] space-y-3.5">
          <h2 className="text-lg font-bold text-[#1F2937]">
            Quick Tips for Accurate Measurements
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#6B7280]">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
              <span>Measure first thing in the morning before eating or drinking.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
              <span>Keep the tape flat against your skin—do not pull it tight enough to squeeze.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
              <span>Stand relaxed and breathe out normally without sucking in your stomach.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
              <span>Measure each spot twice to confirm you get the exact same number.</span>
            </li>
          </ul>
        </section>
      </div>

      <section className="lg:col-span-7 h-fit bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)] space-y-4">
        <h2 className="text-lg font-bold text-[#1F2937]">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#E5E2DC]">
          {HOME_FAQS.map((faq) => (
            <article key={faq.question} className="py-3.5 first:pt-1 last:pb-1">
              <h3 className="text-sm font-bold text-[#1F2937]">{faq.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
