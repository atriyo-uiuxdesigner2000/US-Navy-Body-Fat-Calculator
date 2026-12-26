import React from 'react';

export type GuidePart = 'neck' | 'waist-male' | 'waist-female' | 'hip';

interface TapeGuideDiagramProps {
  part: GuidePart;
  compact?: boolean;
}

const GUIDE_META: Record<
  GuidePart,
  { title: string; tip: string }
> = {
  neck: {
    title: 'How to measure your neck',
    tip: "Wrap the tape around your neck just below the front bump (Adam's apple). Keep your head straight and relaxed.",
  },
  'waist-male': {
    title: 'How to measure your waist (Male)',
    tip: 'Wrap the tape flat right across your belly button. Stand relaxed, breathe out normally, and do not pull your stomach in.',
  },
  'waist-female': {
    title: 'How to measure your waist (Female)',
    tip: 'Wrap the tape around the thinnest part of your waist, usually just above your belly button. Keep the tape flat all the way around.',
  },
  hip: {
    title: 'How to measure your hips (Female)',
    tip: 'Stand with your feet together and wrap the tape flat around the widest part of your hips.',
  },
};

export const TapeGuideDiagram: React.FC<TapeGuideDiagramProps> = ({
  part,
  compact = false,
}) => {
  const meta = GUIDE_META[part];

  return (
    <div
      className={`rounded-2xl border border-[#E5E2DC] bg-[#F8F7F4] ${
        compact ? 'p-3.5' : 'p-5'
      } flex flex-col sm:flex-row items-center gap-4`}
    >
      <div className="shrink-0 w-24 h-24 rounded-2xl bg-white border border-[#E5E2DC] flex items-center justify-center p-2">
        {part === 'neck' && (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            aria-label="Diagram showing neck tape placement below Adam's apple"
          >
            {/* Head & Neck side-front silhouette */}
            <path
              d="M35 16 C35 8, 65 8, 65 24 C65 34, 60 40, 58 44 L58 60 C72 64, 82 72, 84 88 L16 88 C18 72, 28 64, 42 60 L42 44 C37 40, 35 30, 35 16 Z"
              fill="#F3F1EC"
              stroke="#6B7280"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Adam's apple / larynx notch */}
            <circle cx="50" cy="46" r="2.2" fill="#6B7280" />
            {/* Sloping tape just below larynx */}
            <path
              d="M40 50 Q50 56 60 51"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M40 50 Q50 47 60 51"
              fill="none"
              stroke="#0F766E"
              strokeWidth="1.5"
              strokeDasharray="3 2"
              opacity="0.55"
            />
            {/* Arrow pointer */}
            <line x1="76" y1="45" x2="63" y2="51" stroke="#0F766E" strokeWidth="1.5" />
            <circle cx="77" cy="45" r="2" fill="#0F766E" />
          </svg>
        )}

        {part === 'waist-male' && (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            aria-label="Diagram showing men's waist tape placement at belly button level"
          >
            {/* Male torso */}
            <path
              d="M26 14 L74 14 L70 50 C69 58, 70 68, 73 88 L27 88 C30 68, 31 58, 30 50 Z"
              fill="#F3F1EC"
              stroke="#6B7280"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Navel dot */}
            <circle cx="50" cy="59" r="2.2" fill="#1F2937" />
            {/* Horizontal tape at navel */}
            <path
              d="M29 59 Q50 63 71 59"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M29 59 Q50 55 71 59"
              fill="none"
              stroke="#0F766E"
              strokeWidth="1.5"
              strokeDasharray="3 2"
              opacity="0.5"
            />
            <line x1="84" y1="59" x2="73" y2="59" stroke="#0F766E" strokeWidth="1.5" />
            <circle cx="85" cy="59" r="2" fill="#0F766E" />
          </svg>
        )}

        {part === 'waist-female' && (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            aria-label="Diagram showing women's waist tape placement at the narrowest part of torso"
          >
            {/* Female torso */}
            <path
              d="M28 14 L72 14 L64 46 C62 52, 74 66, 76 88 L24 88 C26 66, 38 52, 36 46 Z"
              fill="#F3F1EC"
              stroke="#6B7280"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Navel below waist */}
            <circle cx="50" cy="58" r="2" fill="#6B7280" />
            {/* Tape at narrowest torso */}
            <path
              d="M35 46 Q50 50 65 46"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M35 46 Q50 42 65 46"
              fill="none"
              stroke="#0F766E"
              strokeWidth="1.5"
              strokeDasharray="3 2"
              opacity="0.5"
            />
            <line x1="82" y1="46" x2="68" y2="46" stroke="#0F766E" strokeWidth="1.5" />
            <circle cx="83" cy="46" r="2" fill="#0F766E" />
          </svg>
        )}

        {part === 'hip' && (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            aria-label="Diagram showing hip tape placement around widest part of hips"
          >
            {/* Lower torso and hips */}
            <path
              d="M34 14 L66 14 L64 34 C72 46, 78 58, 76 74 L68 90 L32 90 L24 74 C22 58, 28 46, 36 34 Z"
              fill="#F3F1EC"
              stroke="#6B7280"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Horizontal tape at widest hip */}
            <path
              d="M23 64 Q50 70 77 64"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M23 64 Q50 59 77 64"
              fill="none"
              stroke="#0F766E"
              strokeWidth="1.5"
              strokeDasharray="3 2"
              opacity="0.5"
            />
            <line x1="88" y1="64" x2="79" y2="64" stroke="#0F766E" strokeWidth="1.5" />
            <circle cx="89" cy="64" r="2" fill="#0F766E" />
          </svg>
        )}
      </div>

      <div className="text-left">
        <p className="text-sm font-semibold text-[#1F2937]">{meta.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">{meta.tip}</p>
      </div>
    </div>
  );
};
