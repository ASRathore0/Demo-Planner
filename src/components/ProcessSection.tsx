import React from 'react';
import { PROCESS_STEPS } from '../data/weddingData';
import { EditorialReveal } from './MotionPrimitives';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="border-y border-[#D9CCB8]/60 bg-[#EFE9DE] py-20 text-[#151515] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <EditorialReveal className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#C6A66B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
              How We Make It Special
            </span>
          </div>
          <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-[#151515] sm:text-5xl">
            From First Conversation to{' '}
            <span className="italic font-normal text-[#A28249]">
              Standing Ovation
            </span>
          </h2>
        </EditorialReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <EditorialReveal
              key={step.number}
              delay={index * 0.08}
              className="group relative border-t border-[#C6A66B]/60 pt-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-editorial text-5xl font-light text-[#A28249] transition-colors group-hover:text-[#151515]">
                  {step.number}
                </span>
                <span className="h-2 w-2 rounded-full border border-[#C6A66B] bg-[#F8F5EF] transition-colors group-hover:bg-[#C6A66B]" />
              </div>

              <h3 className="font-editorial mt-5 text-2xl font-medium text-[#151515]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#5C564E]">
                {step.description}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
