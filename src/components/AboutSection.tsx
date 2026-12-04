import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/weddingData';
import { EditorialReveal, ImageReveal } from './MotionPrimitives';
import { assetUrl } from '../utils/assetUrl';

export const AboutSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F5EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Large Editorial Photograph */}
          <div className="lg:col-span-6">
            <ImageReveal className="relative">
              <div className="relative overflow-hidden bg-[#EFE9DE]">
                <img
                  src={assetUrl('/images/Fireworks.jpg')}
                  alt="Luxury Indian wedding floral mandap and brass lanterns in a Lucknow heritage courtyard"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-4 border border-[#F8F5EF]/35" />
              </div>

              {/* Tasteful Floating Monogram Seal */}
              <div className="mt-4 flex items-center justify-between border-t border-[#C6A66B]/40 pt-3 text-xs tracking-[0.14em] uppercase text-[#5C564E] sm:mt-5">
                <span>Lucknow, Uttar Pradesh</span>
                <span className="text-[#A28249]">{BRAND_INFO.tagline}</span>
              </div>
            </ImageReveal>
          </div>

          {/* Right Column: Editorial Brand Story & Decorative Typography */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#C6A66B]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
                  The Atelier
                </span>
              </div>

              <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-[#151515] sm:text-5xl lg:text-[54px]">
                More Than Planning.{' '}
                <span className="italic font-normal text-[#A28249]">
                  We Create Experiences.
                </span>
              </h2>
            </EditorialReveal>

            {/* Decorative Editorial Pull-Typography Element */}
            <EditorialReveal delay={0.1}>
              <div className="my-7 border-l-2 border-[#C6A66B] pl-5 sm:my-8 sm:pl-6">
                <p className="font-editorial text-2xl italic leading-snug text-[#151515]/85 sm:text-[26px]">
                  “Every celebration carries a rhythm—the hush before the bridal
                  palki appears, the warmth of marigold at dusk, the spark that
                  lights the night sky.”
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="space-y-4 text-[15px] leading-relaxed text-[#5C564E] sm:text-base">
                <p>
                  <strong className="font-semibold text-[#151515]">
                    Lucknow Wedding Planner
                  </strong>{' '}
                  is a dedicated wedding planning and event production studio in
                  Lucknow, Uttar Pradesh, known for designing unforgettable
                  bride and groom entrances, traditional and contemporary palki
                  processions, dramatic fireworks, and bespoke wedding decor.
                </p>
                <p>
                  Whether dressing a cherished family residence for haldi and
                  mehendi or directing a multi-hundred-guest varmala and sangeet
                  production across Lucknow’s finest venues, we combine creative
                  direction with calm, punctual execution so your family can
                  savour every moment.
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.25}>
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="button"
                  onClick={() => scrollTo('experiences')}
                  className="group inline-flex cursor-pointer items-center justify-center gap-3 bg-[#151515] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] transition-colors hover:bg-[#2A2824]"
                >
                  <span>Discover Signature Services</span>
                  <ArrowRight className="h-4 w-4 text-[#C6A66B] transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('enquiry')}
                  className="inline-flex cursor-pointer items-center justify-center border border-[#151515]/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#151515] transition-colors hover:border-[#C6A66B] hover:text-[#A28249]"
                >
                  Speak With Our Team
                </button>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
