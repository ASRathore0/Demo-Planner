import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { EditorialReveal, ImageReveal } from '../components/MotionPrimitives';
import { BRAND_INFO, SERVICES } from '../data/weddingData';
import { buildWhatsAppUrl } from '../services/api';
import { assetUrl } from '../utils/assetUrl';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);
  const whatsappUrl = buildWhatsAppUrl(service.whatsappPrefill);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${service.title} | Lucknow Wedding Planner`;
  }, [service.title, slug]);

  return (
    <main className="bg-[#F8F5EF] pt-28 pb-20 text-[#151515] sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Back Breadcrumb */}
        <Link
          to="/#experiences"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C564E] transition-colors hover:text-[#151515]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#A28249]" />
          <span>Back to All Experiences</span>
        </Link>

        {/* Hero Split */}
        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ImageReveal className="overflow-hidden bg-[#EFE9DE]">
              <img
                src={assetUrl(service.image)}
                alt={service.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </ImageReveal>
          </div>

          <div className="lg:col-span-5">
            <EditorialReveal>
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
                Experience {service.number} · {service.subtitle}
              </span>

              <h1 className="font-editorial mt-3 text-4xl leading-[1.08] font-medium text-[#151515] sm:text-5xl">
                {service.title}
              </h1>

              <p className="mt-5 text-[15px] leading-relaxed text-[#5C564E] sm:text-base">
                {service.fullDescription}
              </p>

              {/* Ideal For Tags */}
              <div className="mt-6">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A28249]">
                  Ideal For
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {service.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#D9CCB8] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#151515]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-7 border-t border-[#C6A66B]/30 pt-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#151515]">
                  What Is Included
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#5C564E]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A28249]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Enquiry CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#151515] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F5EF] transition-colors hover:bg-[#2A2824]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={`tel:${BRAND_INFO.whatsappRaw}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#151515]/30 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#151515] transition-colors hover:border-[#C6A66B]"
                >
                  <Phone className="h-4 w-4 text-[#A28249]" />
                  <span>Call Now</span>
                </a>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* Explore Other Services */}
        <section className="mt-20 border-t border-[#C6A66B]/30 pt-14 sm:mt-28">
          <h2 className="font-editorial text-3xl font-medium text-[#151515] sm:text-4xl">
            Explore More Signature Experiences
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="group border border-[#D9CCB8] bg-[#FFFFFF] p-5 transition-colors hover:border-[#C6A66B]"
              >
                <div className="overflow-hidden bg-[#EFE9DE]">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A28249]">
                  {item.number} · {item.subtitle}
                </span>
                <h3 className="font-editorial mt-1.5 flex items-center justify-between text-2xl font-medium text-[#151515]">
                  <span>{item.title}</span>
                  <ArrowRight className="h-4 w-4 text-[#A28249] transition-transform group-hover:translate-x-1" />
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
