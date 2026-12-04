import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { InstagramIcon } from './InstagramIcon';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/weddingData';
import { buildWhatsAppUrl } from '../services/api';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Instagram', href: '#instagram' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false);
    const id = hash.replace('#', '');
    if (!isHomePage) {
      navigate(`/#${id}`);
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const useDarkChrome = !isHomePage || scrolled;
  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Namaste Lucknow Wedding Planner! I would like to plan an upcoming wedding celebration in Lucknow.'
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          useDarkChrome
            ? 'border-b border-[#C6A66B]/20 bg-[#151515]/95 py-3 backdrop-blur-md shadow-sm'
            : 'bg-gradient-to-b from-[#151515]/80 via-[#151515]/40 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Lucknow Wedding Planner Home"
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleSectionLink(item.href)}
                className="cursor-pointer whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.14em] text-[#F8F5EF]/85 transition-colors hover:text-[#C6A66B]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden shrink-0 items-center gap-4 xl:gap-5 lg:flex">
            <a
              href={`tel:${BRAND_INFO.whatsappRaw}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium tracking-wide text-[#D9CCB8] transition-colors hover:text-[#FFFFFF]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C6A66B]" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => handleSectionLink('#enquiry')}
              className="cursor-pointer whitespace-nowrap border border-[#C6A66B] bg-[#C6A66B] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#151515] transition-all hover:bg-[#DFC799] hover:border-[#DFC799]"
            >
              Plan Your Wedding
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A66B]/40 bg-[#151515]/70 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151515] px-6 py-6 text-[#F8F5EF] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#C6A66B]/20 pb-4">
              <BrandLogo variant="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A66B]/40 text-[#F8F5EF] hover:border-[#C6A66B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="my-auto flex flex-col gap-5 py-6"
            >
              {[
                ...NAV_LINKS,
                { label: 'Enquire Now', href: '#enquiry' },
              ].map((link, idx) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleSectionLink(link.href)}
                  className="group flex items-baseline justify-between border-b border-[#FFFFFF]/10 pb-3 text-left"
                >
                  <span className="font-editorial text-3xl font-medium text-[#F8F5EF] transition-colors group-hover:text-[#C6A66B]">
                    {link.label}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-[#C6A66B]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#C6A66B]/20 pt-5">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center bg-[#C6A66B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151515]"
              >
                Chat on WhatsApp
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BRAND_INFO.whatsappRaw}`}
                  className="flex items-center justify-center gap-2 border border-[#D9CCB8]/30 px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#F8F5EF]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C6A66B]" />
                  <span>Call Us</span>
                </a>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-[#D9CCB8]/30 px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#F8F5EF]"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#C6A66B]" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
