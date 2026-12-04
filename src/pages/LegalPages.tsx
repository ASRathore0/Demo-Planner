import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../data/weddingData';

export const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Privacy Policy | Lucknow Wedding Planner';
  }, []);

  return (
    <main className="bg-[#F8F5EF] pt-28 pb-20 text-[#151515] sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C564E] hover:text-[#151515]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#A28249]" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-editorial mt-6 text-4xl font-medium text-[#151515] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#A28249]">
          Lucknow Wedding Planner · {BRAND_INFO.location}
        </p>

        <div className="mt-8 space-y-6 border-t border-[#C6A66B]/30 pt-8 text-sm leading-relaxed text-[#5C564E] sm:text-[15px]">
          <section>
            <h2 className="font-editorial text-2xl font-medium text-[#151515]">
              1. Information You Share With Us
            </h2>
            <p className="mt-2">
              When you submit an enquiry through our website, you voluntarily
              provide details such as your full name, phone or WhatsApp number,
              preferred wedding dates, venue location, event type, and
              celebration preferences. This information is formatted into a
              direct WhatsApp message or handled by our planning team solely to
              respond to your event enquiry.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-medium text-[#151515]">
              2. How We Use Your Details
            </h2>
            <p className="mt-2">
              We use your contact details strictly to check date availability,
              prepare tailored wedding entry, palki, decor, or fireworks
              proposals, and coordinate consultations via WhatsApp or telephone (
              {BRAND_INFO.phoneDisplay}). We never sell, rent, or distribute
              client contact details to unrelated third parties.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-medium text-[#151515]">
              3. Third-Party Platforms
            </h2>
            <p className="mt-2">
              Clicking WhatsApp or Instagram links opens external platforms
              governed by their respective privacy policies. Please contact us
              directly at {BRAND_INFO.phoneDisplay} if you prefer offline
              coordination or wish to update or delete any enquiry records.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export const TermsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Terms & Conditions | Lucknow Wedding Planner';
  }, []);

  return (
    <main className="bg-[#F8F5EF] pt-28 pb-20 text-[#151515] sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C564E] hover:text-[#151515]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#A28249]" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-editorial mt-6 text-4xl font-medium text-[#151515] sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#A28249]">
          Lucknow Wedding Planner · {BRAND_INFO.location}
        </p>

        <div className="mt-8 space-y-6 border-t border-[#C6A66B]/30 pt-8 text-sm leading-relaxed text-[#5C564E] sm:text-[15px]">
          <section>
            <h2 className="font-editorial text-2xl font-medium text-[#151515]">
              1. Bookings &amp; Venue Permissions
            </h2>
            <p className="mt-2">
              All event dates, bridal entries, palki bookings, special effects,
              and firework displays are subject to availability and written
              confirmation. Clients are responsible for confirming venue-level
              clearances for aerial fireworks, sound timings, and power load
              requirements where applicable.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-medium text-[#151515]">
              2. Concepts &amp; Visual References
            </h2>
            <p className="mt-2">
              Visual previews displayed on this website represent curated
              concepts and signature production styles. Final floral shades,
              prop dimensions, and stage layouts are customised to suit your
              chosen venue and seasonal floral availability.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-medium text-[#151515]">
              3. Direct Consultation
            </h2>
            <p className="mt-2">
              For detailed payment schedules, cancellation clauses, or custom
              production agreements, please connect directly with Lucknow Wedding
              Planner on {BRAND_INFO.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
