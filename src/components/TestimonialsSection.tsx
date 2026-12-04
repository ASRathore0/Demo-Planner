import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/weddingData';
import { EditorialReveal } from './MotionPrimitives';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="border-b border-[#D9CCB8]/60 bg-[#F8F5EF] py-20 text-[#151515] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <EditorialReveal className="flex flex-col justify-between gap-6 border-b border-[#C6A66B]/30 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#C6A66B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
                Kind Words
              </span>
            </div>
            <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-[#151515] sm:text-5xl">
              Stories &amp;{' '}
              <span className="italic font-normal text-[#A28249]">
                Celebration Reflections
              </span>
            </h2>
          </div>

          {/* Transparent disclosure required until genuine client quotes are supplied */}
          <p className="inline-flex items-center self-start border border-[#C6A66B]/45 bg-[#EFE9DE] px-3.5 py-2 text-[11px] font-medium tracking-wide text-[#5C564E] md:self-end">
            Placeholder Preview · Verified couple testimonials coming soon
          </p>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <EditorialReveal
              key={item.id}
              delay={idx * 0.08}
              className="flex flex-col justify-between border border-[#D9CCB8] bg-[#FFFFFF] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-[#C6A66B]" />
                  {item.isPlaceholder && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A28249]">
                      Sample Placeholder
                    </span>
                  )}
                </div>

                <blockquote className="font-editorial mt-5 text-xl leading-relaxed text-[#151515]">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-8 border-t border-[#EFE9DE] pt-4">
                <p className="text-sm font-semibold text-[#151515]">
                  {item.coupleName}
                </p>
                <p className="mt-0.5 text-xs text-[#5C564E]">
                  {item.eventType} · {item.location}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
