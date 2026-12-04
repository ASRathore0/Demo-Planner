import React from 'react';
import { Check } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/weddingData';
import { EditorialReveal } from './MotionPrimitives';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="bg-[#F8F5EF] py-20 text-[#151515] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5">
            <EditorialReveal className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#C6A66B]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
                  Why Families Trust Us
                </span>
              </div>
              <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-[#151515] sm:text-5xl">
                Crafted With{' '}
                <span className="italic font-normal text-[#A28249]">
                  Intention, Precision
                </span>{' '}
                &amp; Warmth
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#5C564E]">
                Luxury wedding production is never loud—it is felt in effortless
                timing, thoughtful styling, and moments that honour your family’s
                traditions while feeling unmistakably original.
              </p>
            </EditorialReveal>
          </div>

          {/* Right 6-Point Editorial List */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US.map((pillar, idx) => (
              <EditorialReveal
                key={pillar.title}
                delay={idx * 0.06}
                className="border border-[#D9CCB8]/80 bg-[#FFFFFF] p-6 transition-colors hover:border-[#C6A66B] sm:p-7"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A66B]/50 bg-[#F8F5EF] text-[#A28249]">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-editorial mt-5 text-2xl font-medium text-[#151515]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E]">
                  {pillar.description}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
