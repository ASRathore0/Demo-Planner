import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_INFO, SERVICES } from '../data/weddingData';
import { buildWhatsAppUrl } from '../services/api';
import { BrandLogo } from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Lucknow Wedding Planner! I would like to enquire about an upcoming wedding celebration.'
  );

  return (
    <footer className="bg-[#151515] pb-24 pt-16 text-[#D9CCB8] md:pb-12 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#C6A66B]/20 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#D9CCB8]/85">
              Luxury wedding planning and celebration production studio in
              Lucknow, specialising in grand bride and groom entries, floral
              palki processions, fireworks, home decoration, and stage styling.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Lucknow Wedding Planner on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A66B]/40 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A66B]/40 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`tel:${BRAND_INFO.whatsappRaw}`}
                aria-label="Call Lucknow Wedding Planner"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A66B]/40 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A66B]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'About Us', id: 'about' },
                { label: 'Signature Experiences', id: 'experiences' },
                { label: 'Featured Portfolio', id: 'portfolio' },
                { label: 'Our Process', id: 'process' },
                { label: 'Instagram', id: 'instagram' },
                { label: 'Enquire Now', id: 'enquiry' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleAnchor(link.id)}
                    className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A66B]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A66B]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A66B]" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_INFO.whatsappRaw}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#FFFFFF]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C6A66B]" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C6A66B]" />
                  <span>WhatsApp Concierge</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#FFFFFF]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#C6A66B]" />
                  <span>{BRAND_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#D9CCB8]/70 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} Lucknow Wedding Planner. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="transition-colors hover:text-[#FFFFFF]"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="transition-colors hover:text-[#FFFFFF]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
