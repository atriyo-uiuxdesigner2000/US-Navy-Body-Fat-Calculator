import { useEffect, useMemo, useRef, useState } from 'react';
import { Calculator, BarChart3, Ruler, UserCheck } from 'lucide-react';
import type {
  FormValues,
  Gender,
  RoutePath,
  SavedEntry,
  UnitSystem,
} from './types/calculator';
import { convertFormValues, validateAndCompute } from './utils/navyFormula';
import { clearSavedEntries, loadSavedEntries, saveEntries } from './utils/storage';
import { SEO_PAGES } from './data/seoPages';
import { AdSlot } from './components/AdSlot';
import { CalculatorCard } from './components/CalculatorCard';
import { ResultCard } from './components/ResultCard';
import { ProgressTracker } from './components/ProgressTracker';
import { ChartPage } from './components/ChartPage';
import { HowToMeasurePage } from './components/HowToMeasurePage';
import { SeoContentSection } from './components/SeoContentSection';
import { InfoPage } from './components/InfoPage';

const EMPTY_FORM: FormValues = {
  height: '',
  neck: '',
  waist: '',
  hip: '',
  weight: '',
};

const VALID_PATHS: RoutePath[] = [
  '/',
  '/men',
  '/women',
  '/chart',
  '/how-to-measure',
  '/about',
  '/privacy-policy',
  '/terms',
  '/contact',
];

function parseRouteFromLocation(): RoutePath {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (VALID_PATHS.includes(path as RoutePath)) {
    return path as RoutePath;
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (VALID_PATHS.includes(hash as RoutePath)) {
    return hash as RoutePath;
  }
  return '/';
}

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => parseRouteFromLocation());
  const [gender, setGender] = useState<Gender>(() =>
    parseRouteFromLocation() === '/women' ? 'female' : 'male'
  );
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [hasCalculated, setHasCalculated] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [savedEntries, setSavedEntries] = useState<SavedEntry[]>(() =>
    loadSavedEntries()
  );
  const [justSaved, setJustSaved] = useState(false);
  const resultContainerRef = useRef<HTMLDivElement | null>(null);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromLocation();
      setRoute(next);
      if (next === '/men') setGender('male');
      if (next === '/women') setGender('female');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update <title> and SEO meta tags on route change
  useEffect(() => {
    const pageMeta = SEO_PAGES[route];
    document.title = pageMeta.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };
    updateMeta('meta[name="description"]', pageMeta.description);
    updateMeta('meta[property="og:title"]', pageMeta.title);
    updateMeta('meta[property="og:description"]', pageMeta.description);
    updateMeta('meta[name="twitter:title"]', pageMeta.title);
    updateMeta('meta[name="twitter:description"]', pageMeta.description);
  }, [route]);

  const navigate = (target: RoutePath) => {
    if (target === '/men') setGender('male');
    if (target === '/women') setGender('female');
    if (target !== route) {
      window.history.pushState({}, '', target);
      setRoute(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Real-time validation & result computation
  const { result, issue } = useMemo(
    () => validateAndCompute(values, gender, unit),
    [values, gender, unit]
  );

  // Once user clicks Calculate (or has valid numbers while editing), keep result smooth & live
  const displayedResult = hasCalculated && !issue ? result : null;

  const handleGenderChange = (nextGender: Gender) => {
    setGender(nextGender);
    setJustSaved(false);
  };

  const handleUnitChange = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;
    setValues((prev) => convertFormValues(prev, unit, nextUnit));
    setUnit(nextUnit);
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setJustSaved(false);
    // Show live gentle validation as soon as user starts fixing or typing invalid data
    if (hasCalculated) {
      setShowValidation(true);
    }
  };

  const handleCalculate = () => {
    setShowValidation(true);
    if (!issue && result) {
      setHasCalculated(true);
      setJustSaved(false);
      if (window.innerWidth < 1024 && resultContainerRef.current) {
        resultContainerRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    }
  };

  const handleFillSample = () => {
    const sampleMetric: FormValues =
      gender === 'male'
        ? { height: '178', neck: '38', waist: '85', hip: '', weight: '76' }
        : { height: '165', neck: '33', waist: '71', hip: '96', weight: '62' };

    const nextValues =
      unit === 'metric'
        ? sampleMetric
        : convertFormValues(sampleMetric, 'metric', 'imperial');

    setValues(nextValues);
    setHasCalculated(true);
    setShowValidation(false);
    setJustSaved(false);
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setHasCalculated(false);
    setShowValidation(false);
    setJustSaved(false);
  };

  const handleSaveResult = () => {
    if (!displayedResult) return;
    const newEntry: SavedEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
      gender,
      bfp: displayedResult.bfp,
      waistCm: displayedResult.waistCm,
      weightKg: displayedResult.weightKg,
    };
    const updated = [newEntry, ...savedEntries];
    setSavedEntries(updated);
    saveEntries(updated);
    setJustSaved(true);
  };

  const handleDeleteEntry = (id: string) => {
    const updated = savedEntries.filter((e) => e.id !== id);
    setSavedEntries(updated);
    saveEntries(updated);
  };

  const handleClearAll = () => {
    setSavedEntries([]);
    clearSavedEntries();
  };

  const currentMeta = SEO_PAGES[route];
  const isCalculatorPage = route === '/' || route === '/men' || route === '/women';

  const navItems: { path: RoutePath; label: string }[] = [
    { path: '/', label: 'Calculator' },
    { path: '/men', label: 'Men' },
    { path: '/women', label: 'Women' },
    { path: '/chart', label: 'Chart' },
    { path: '/how-to-measure', label: 'How to Measure' },
  ];

  const footerLegalItems: { path: RoutePath; label: string }[] = [
    { path: '/about', label: 'About' },
    { path: '/privacy-policy', label: 'Privacy Policy' },
    { path: '/terms', label: 'Terms of Use' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1F2937] pb-20 md:pb-0">
      {/* Top Bar Contract: 3 zones (Wordmark — Nav Links — 1 Primary Action) */}
      <header className="pt-3 sm:pt-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 bg-white/95 backdrop-blur-md border border-[#E5E2DC] rounded-full shadow-[0_4px_20px_-4px_rgba(31,41,55,0.05)] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="text-lg font-bold tracking-tight text-[#1F2937] whitespace-nowrap shrink-0"
          >
            NavyTape
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = route === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#0F766E] font-semibold border-b-2 border-[#0F766E]'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => navigate(isCalculatorPage ? '/how-to-measure' : '/')}
              className="min-h-[40px] px-5 py-2 rounded-full bg-[#0F766E] hover:bg-[#0D665F] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {isCalculatorPage ? 'Tape Guide' : 'Calculator'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* AdSense Slot: Top Banner */}
        <AdSlot slotName="top" />

        {/* Page Hero Heading */}
        <section className="max-w-3xl pt-1">
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2937]"
            style={{ textWrap: 'balance' }}
          >
            {currentMeta.h1}
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#6B7280]">
            {currentMeta.subtitle}
          </p>
        </section>

        {/* Main Page Content */}
        {isCalculatorPage ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Calculator Inputs */}
              <div className="lg:col-span-6">
                <CalculatorCard
                  gender={gender}
                  unit={unit}
                  values={values}
                  issue={issue}
                  showValidation={showValidation}
                  onGenderChange={handleGenderChange}
                  onUnitChange={handleUnitChange}
                  onFieldChange={handleFieldChange}
                  onCalculate={handleCalculate}
                  onFillSample={handleFillSample}
                  onReset={handleReset}
                />
              </div>

              {/* Right Column: Result Card + AdSense Slot Below Result */}
              <div ref={resultContainerRef} className="lg:col-span-6 space-y-5">
                <ResultCard
                  result={displayedResult}
                  gender={gender}
                  unit={unit}
                  justSaved={justSaved}
                  onSaveResult={handleSaveResult}
                />
                {/* AdSense Slot: Below Result */}
                <AdSlot slotName="below-result" />
              </div>
            </div>

            {/* Zero-Login Local Progress Tracker */}
            <ProgressTracker
              entries={savedEntries}
              unit={unit}
              onDeleteEntry={handleDeleteEntry}
              onClearAll={handleClearAll}
            />

            {/* Programmatic SEO Content Section */}
            <SeoContentSection
              route={route as '/' | '/men' | '/women'}
              onNavigate={navigate}
            />
          </>
        ) : route === '/chart' ? (
          <ChartPage onNavigate={navigate} />
        ) : route === '/how-to-measure' ? (
          <HowToMeasurePage onNavigate={navigate} />
        ) : (
          <InfoPage
            route={route as '/about' | '/privacy-policy' | '/terms' | '/contact'}
            onNavigate={navigate}
          />
        )}
      </main>

      {/* Clean Footer with pSEO Quick Links, AdSense Policy Pages & Disclaimer */}
      <footer className="px-4 sm:px-6 pb-8 pt-4 mt-10">
        <div className="max-w-6xl mx-auto bg-white border border-[#E5E2DC] rounded-3xl px-6 py-7 shadow-[0_4px_20px_-4px_rgba(31,41,55,0.04)] space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-sm font-bold text-[#1F2937]">NavyTape</p>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#6B7280]"
            >
              {[...navItems, ...footerLegalItems].map((item) => {
                const active = route === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#0F766E] font-semibold'
                        : 'hover:text-[#0F766E]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B7280]">
            <p>
              Disclaimer: This calculator provides an estimate using the US Navy formula for informational purposes only and is not a medical diagnosis.
            </p>
            <p className="whitespace-nowrap">
              100% client-side · Data stays on your device
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Thumb-Zone Bottom Quick Navigation (<= 15% viewport height) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5E2DC]"
      >
        <div className="grid grid-cols-4 h-16">
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`flex flex-col items-center justify-center gap-1 cursor-pointer ${
              route === '/' ? 'text-[#0F766E]' : 'text-[#6B7280]'
            }`}
          >
            <Calculator className="w-5 h-5" />
            <span className="text-[11px] font-medium leading-none">Calculator</span>
          </button>
          <button
            type="button"
            onClick={() => navigate(gender === 'female' ? '/women' : '/men')}
            className={`flex flex-col items-center justify-center gap-1 cursor-pointer ${
              route === '/men' || route === '/women'
                ? 'text-[#0F766E]'
                : 'text-[#6B7280]'
            }`}
          >
            <UserCheck className="w-5 h-5" />
            <span className="text-[11px] font-medium leading-none">
              {gender === 'female' ? 'Women' : 'Men'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/chart')}
            className={`flex flex-col items-center justify-center gap-1 cursor-pointer ${
              route === '/chart' ? 'text-[#0F766E]' : 'text-[#6B7280]'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-[11px] font-medium leading-none">Chart</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/how-to-measure')}
            className={`flex flex-col items-center justify-center gap-1 cursor-pointer ${
              route === '/how-to-measure' ? 'text-[#0F766E]' : 'text-[#6B7280]'
            }`}
          >
            <Ruler className="w-5 h-5" />
            <span className="text-[11px] font-medium leading-none">Measure</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
