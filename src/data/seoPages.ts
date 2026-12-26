import type { RoutePath } from '../types/calculator';

export interface PageSeoMeta {
  path: RoutePath;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
}

export const SEO_PAGES: Record<RoutePath, PageSeoMeta> = {
  '/': {
    path: '/',
    navLabel: 'Calculator',
    title: 'NavyTape — US Navy Body Fat Percentage Calculator',
    description:
      'Calculate your body fat percentage free with the US Navy tape-measure method. Includes visual guides, metric & imperial auto-conversion, and local progress tracking.',
    h1: 'US Navy Body Fat Calculator',
    subtitle:
      'Estimate your body fat percentage in under a minute with a standard measuring tape. Private, free, and saved only on your device.',
  },
  '/men': {
    path: '/men',
    navLabel: 'Men',
    title: 'Body Fat Calculator for Men (US Navy Method) — NavyTape',
    description:
      'Free US Navy body fat calculator tailored for men. Measure your neck and navel-level waist to see your ACE category, fat mass, and lean mass.',
    h1: 'Body Fat Calculator for Men',
    subtitle:
      'Uses the male US Navy formula with neck and belly-button waist measurements—plus men’s ACE fitness ranges.',
  },
  '/women': {
    path: '/women',
    navLabel: 'Women',
    title: 'Body Fat Calculator for Women (US Navy Method) — NavyTape',
    description:
      'Free US Navy body fat calculator tailored for women. Measure your neck, natural waist, and hips to check your ACE range and lean body mass.',
    h1: 'Body Fat Calculator for Women',
    subtitle:
      'Uses the female US Navy formula with neck, narrowest waist, and hip measurements—plus women’s ACE fitness ranges.',
  },
  '/chart': {
    path: '/chart',
    navLabel: 'Chart',
    title: 'Body Fat Percentage Chart (Men & Women) — ACE Ranges',
    description:
      'View the complete American Council on Exercise (ACE) body fat percentage chart for men and women, from Essential Fat to Athletes, Fitness, Average, and Obese.',
    h1: 'Body Fat Percentage Chart',
    subtitle:
      'Compare your body fat percentage against the standard American Council on Exercise (ACE) categories for adult men and women.',
  },
  '/how-to-measure': {
    path: '/how-to-measure',
    navLabel: 'How to Measure',
    title: 'How to Measure Neck, Waist & Hip for the US Navy Method',
    description:
      'Step-by-step visual tape-measure guide for the US Navy body fat test. Learn exact tape placement for neck, men’s waist, women’s waist, and hips.',
    h1: 'How to Measure for the US Navy Method',
    subtitle:
      'Small tape mistakes can shift your body fat estimate by 2–4%. Use these quick visual checks for consistent results every time.',
  },
  '/about': {
    path: '/about',
    navLabel: 'About',
    title: 'About NavyTape — Free US Navy Body Fat Calculator',
    description:
      'Learn about NavyTape, a free, fast, browser-based body fat percentage calculator using the US Navy tape-measure method.',
    h1: 'About NavyTape',
    subtitle:
      'A calm, clutter-free body fat estimation tool built to run completely in your browser.',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy — NavyTape',
    description:
      'Read how NavyTape keeps your body measurements private in your browser using localStorage, with zero server uploads and clear advertising cookie disclosures.',
    h1: 'Privacy Policy',
    subtitle:
      'Your tape measurements stay on your own device—never uploaded to our servers.',
  },
  '/terms': {
    path: '/terms',
    navLabel: 'Terms of Use',
    title: 'Terms of Use — NavyTape',
    description:
      'Simple terms of use for NavyTape. Provided as-is for general informational and fitness tracking purposes only.',
    h1: 'Terms of Use',
    subtitle:
      'Clear, plain-English terms for using the NavyTape calculator and guides.',
  },
  '/contact': {
    path: '/contact',
    navLabel: 'Contact',
    title: 'Contact — NavyTape',
    description:
      'Get in touch with the NavyTape team with feedback, bug reports, or privacy questions.',
    h1: 'Contact Us',
    subtitle:
      'Have a question, spot a bug, or want to share feedback? Reach out anytime by email.',
  },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How accurate is the US Navy body fat formula?',
    answer:
      'For most adults, the US Navy tape-measure method lands within about 3 to 4 percentage points of lab tests like DEXA scans. Even better, it is very consistent for tracking week-to-week changes as long as you measure the exact same spots.',
  },
  {
    question: 'Why does the men’s waist measurement differ from the women’s?',
    answer:
      'Men tend to store abdominal fat around the belly button, so the male formula uses a horizontal measurement right over the navel. Women typically have a distinct natural waist above the belly button and store more fat around the hips, so the female formula measures both the narrowest waist and widest hip.',
  },
  {
    question: 'When is the best time of day to measure?',
    answer:
      'Measure first thing in the morning before eating or drinking, right after using the bathroom. Avoid measuring right after a heavy workout or salty meal, since temporary water retention can add half an inch to your waist.',
  },
  {
    question: 'Is my data private?',
    answer:
      'Yes. Everything runs 100% inside your browser. There are no accounts, no sign-ups, and no server uploads. When you click "Save My Result", your check-ins stay in your own browser’s local storage.',
  },
];

export const MEN_TIPS: string[] = [
  'Stand tall with your arms relaxed at your sides and feet shoulder-width apart.',
  'Measure your waist horizontally right across your belly button (navel)—do not suck your stomach in.',
  'Keep the tape snug against your skin without squeezing or indenting soft tissue.',
  'Read the tape at the end of a normal, relaxed breath out.',
];

export const WOMEN_TIPS: string[] = [
  'Measure your waist at the narrowest part of your torso—usually an inch or two above your belly button.',
  'Measure your hips around the widest part of your buttocks while standing with your feet together.',
  'Look in a mirror from the side to make sure the tape stays level all the way around your back.',
  'Measure in the morning before meals so normal daily bloating does not skew your waist reading.',
];

export const COMMON_MISTAKES: { title: string; fix: string }[] = [
  {
    title: 'Pulling the tape too tight',
    fix: 'If the tape leaves a dent in your skin, your body fat reading will look artificially lower. Keep it flat and lightly touching your skin.',
  },
  {
    title: 'Sucking in your stomach',
    fix: 'Breathe out normally and relax your core before reading the waist number. Holding your breath changes the result by 1–3%.',
  },
  {
    title: 'Letting the tape droop in the back',
    fix: 'A tilted tape adds extra centimeters or inches. Use a mirror or measure with your back lightly near a wall to keep the loop level.',
  },
  {
    title: 'Measuring at a different spot each week',
    fix: 'Even a 1-inch shift up or down on your torso changes your circumference. Pick a clear landmark like your navel or narrowest crease.',
  },
];
