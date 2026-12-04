import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/weddingData';
import { buildWhatsAppUrl } from '../services/api';
import { EditorialReveal, ImageReveal } from './MotionPrimitives';
import { assetUrl } from '../utils/assetUrl';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="experiences"
      className="bg-[#151515] py-20 text-[#F8F5EF] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Section Editorial Header */}
        <EditorialReveal className="mb-14 flex flex-col justify-between gap-6 border-b border-[#C6A66B]/25 pb-10 lg:mb-20 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#C6A66B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A66B]">
                Our Signature Experiences
              </span>
            </div>
            <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-[#FFFFFF] sm:text-5xl lg:text-[56px]">
              Curated Productions for{' '}
              <span className="italic font-normal text-[#DFC799]">
                Unforgettable Celebrations
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#D9CCB8] sm:text-[15px]">
            Each experience is thoughtfully designed and coordinated in-house—from
            custom bridal palkis and cold pyro aisles to home draping and
            varmala stage architecture.
          </p>
        </EditorialReveal>

        {/* Editorial Alternating Service Features */}
        <div className="space-y-16 sm:space-y-24 lg:space-y-28">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;
            const whatsappUrl = buildWhatsAppUrl(service.whatsappPrefill);

            return (
              <article
                key={service.id}
                className="grid grid-cols-1 items-center gap-8 border-b border-[#FFFFFF]/10 pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:pb-20"
              >
                {/* Large Editorial Image */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ImageReveal>
                    <Link
                      to={`/services/${service.slug}`}
                      className="group relative block overflow-hidden bg-[#1F1E1C]"
                    >
                      <img
                        src={assetUrl(service.image)}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/55 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60" />

                      <span className="absolute top-4 left-4 border border-[#C6A66B]/50 bg-[#151515]/80 px-3 py-1 text-[11px] font-medium tracking-[0.24em] text-[#DFC799] backdrop-blur-sm">
                        {service.number}
                      </span>
                    </Link>
                  </ImageReveal>
                </div>

                {/* Editorial Content Column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <EditorialReveal delay={0.08}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A66B]">
                      {service.subtitle}
                    </p>

                    <h3 className="font-editorial mt-3 text-3xl leading-[1.12] font-medium text-[#FFFFFF] sm:text-4xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#D9CCB8]">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#FFFFFF]/10 pt-5 text-sm text-[#F8F5EF]/85">
                      {service.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A66B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 bg-[#C6A66B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151515] transition-colors hover:bg-[#DFC799]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Enquire on WhatsApp</span>
                      </a>

                      <Link
                        to={`/services/${service.slug}`}
                        className="group inline-flex items-center justify-center gap-2 border border-[#D9CCB8]/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#DFC799]"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </EditorialReveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
