import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import type { RoutePath } from '../types/calculator';

interface InfoPageProps {
  route: '/about' | '/privacy-policy' | '/terms' | '/contact';
  onNavigate: (path: RoutePath) => void;
}

export const InfoPage: React.FC<InfoPageProps> = ({ route, onNavigate }) => {
  return (
    <div className="max-w-3xl space-y-6">
      <article className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-7 shadow-xs space-y-5">
        {route === '/about' && (
          <>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                What is NavyTape?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                NavyTape is a free, private, browser-based body fat estimation tool built around the US Navy tape-measure method. All math runs directly inside your web browser—no account, no login, and no waiting.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                Why we built it
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                Many online health calculators are hard to read on a phone, clear your numbers when you switch between centimeters and inches, or skip explaining where to put the measuring tape. NavyTape keeps your numbers intact when switching units, includes clear diagrams for each measurement, and lets you save check-ins locally on your own device.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                How the estimate works
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                The US Navy formula uses your height, neck, and waist (plus hips for women) to estimate your body fat percentage, then compares that number with standard American Council on Exercise (ACE) categories. Results are estimates for everyday fitness tracking, not a medical diagnosis.
              </p>
            </div>
          </>
        )}

        {route === '/privacy-policy' && (
          <>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                1. Your measurements stay on your device
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                NavyTape runs 100% client-side in your browser. The height, neck, waist, hip, and weight numbers you type—and any progress check-ins you save—are stored only inside your browser’s local storage (<code className="text-xs font-mono bg-[#F8F7F4] px-1.5 py-0.5 rounded border border-[#E5E2DC]">localStorage</code>). We do not collect, upload, or store your body measurements on any server.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                2. Deleting your saved data
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                You stay in full control of your saved check-ins. You can delete single entries or tap “Clear All” at any time in the Progress History section, or clear site data in your browser settings.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                3. Cookies, analytics, and advertising
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                To keep NavyTape free, we may display ads served by Google AdSense or measure general site traffic using privacy-friendly analytics. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                Google’s use of advertising cookies enables it and its partners to serve ads based on your visit to this site and other sites on the Internet. You may opt out of personalized advertising by visiting Google Ads Settings (<span className="text-[#1F2937] font-medium">adssettings.google.com</span>) or by adjusting your browser cookie preferences.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                4. Updates to this policy
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                We may update this Privacy Policy from time to time if site features or advertising partners change. Any updates will appear on this page.
              </p>
            </div>
          </>
        )}

        {route === '/terms' && (
          <>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                1. Informational use only
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                NavyTape is provided strictly for general informational and personal fitness tracking purposes. The body fat percentages and lean mass numbers calculated here are mathematical estimates based on the US Navy formula and are not medical advice or a medical diagnosis. Always consult a qualified healthcare professional before making significant diet, exercise, or health decisions.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                2. Provided “as is”
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                This website and calculator are provided “as is” and “as available,” without warranties of any kind. While we work hard to ensure the formulas, unit conversions, and reference charts are accurate, we do not guarantee error-free operation or suitability for any specific medical or clinical purpose.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                3. Local storage responsibility
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                Saved progress entries live only in your local browser storage. Clearing your browser cache, switching devices, or using private/incognito browsing may remove your saved history.
              </p>
            </div>
          </>
        )}

        {route === '/contact' && (
          <>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                Get in touch
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                Have a question about how the US Navy formula works, spotted a display bug on your phone, or have a privacy question? Send us an email and we will do our best to reply promptly.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E2DC] bg-[#F8F7F4] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E2DC] flex items-center justify-center text-[#0F766E] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">Email support</p>
                  <a
                    href="mailto:contact@yourdomain.com"
                    className="text-sm sm:text-base font-semibold text-[#1F2937] hover:text-[#0F766E] transition-colors"
                  >
                    contact@yourdomain.com
                  </a>
                </div>
              </div>
              <a
                href="mailto:contact@yourdomain.com"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-sm font-semibold inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors"
              >
                Send Email
              </a>
            </div>
          </>
        )}

        <div className="pt-3 border-t border-[#E5E2DC]">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#E5E2DC] bg-[#F8F7F4] hover:border-[#0F766E] text-sm font-semibold text-[#1F2937] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0F766E]" />
            Back to Calculator
          </button>
        </div>
      </article>
    </div>
  );
};
