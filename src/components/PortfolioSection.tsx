import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/weddingData';
import { buildWhatsAppUrl } from '../services/api';
import type { PortfolioCategory, PortfolioItem } from '../types/wedding';
import { EditorialReveal } from './MotionPrimitives';
import { assetUrl } from '../utils/assetUrl';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Bride & Groom Entry',
  'Palki Entry',
  'Fireworks & SFX',
  'Home Decoration',
  'DJ & Entertainment',
  'Stage & Venue',
];

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const selectedItem: PortfolioItem | null =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const showNext = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIdx].id);
  }, [filteredItems, selectedIndex]);

  const showPrev = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[prevIdx].id);
  }, [filteredItems, selectedIndex]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedItem, showNext, showPrev]);

  return (
    <section
      id="portfolio"
      className="bg-[#F8F5EF] py-20 text-[#151515] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Header */}
        <EditorialReveal className="flex flex-col justify-between gap-6 border-b border-[#C6A66B]/30 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#C6A66B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
                Featured Wedding Experiences
              </span>
            </div>
            <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-[#151515] sm:text-5xl lg:text-[54px]">
              Moments Crafted Across{' '}
              <span className="italic font-normal text-[#A28249]">Lucknow</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C564E] sm:text-[15px]">
            A visual archive of grand bridal entries, floral palkis, fireworks
            finales, home draping, and stage productions. Select any moment to
            view in full detail.
          </p>
        </EditorialReveal>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter wedding portfolio by category"
          className="mt-8 flex flex-wrap gap-2 sm:mt-10"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                  active
                    ? 'border-[#151515] bg-[#151515] text-[#F8F5EF]'
                    : 'border-[#D9CCB8] bg-transparent text-[#5C564E] hover:border-[#C6A66B] hover:text-[#151515]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Masonry Grid (CSS Columns for True Natural Stagger) */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 lg:gap-6 lg:space-y-6">
          {filteredItems.map((item) => {
            const aspectClass =
              item.aspect === 'tall'
                ? 'aspect-[3/4]'
                : item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';

            return (
              <motion.figure
                layout={!shouldReduceMotion}
                key={item.id}
                className="group relative break-inside-avoid overflow-hidden bg-[#EFE9DE]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-label={`View ${item.title}`}
                  className="relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={assetUrl(item.mediaType === 'video' ? item.poster || item.src : item.src)}
                      alt={item.alt}
                      loading="lazy"
                      className={`w-full ${aspectClass} object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />

                    {/* Subtle Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-[#151515]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                    {/* Top Right Icon */}
                    <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F5EF]/30 bg-[#151515]/65 text-[#F8F5EF] backdrop-blur-sm transition-transform group-hover:scale-105">
                      {item.mediaType === 'video' ? (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Expand className="h-3.5 w-3.5" />
                      )}
                    </span>

                    {/* Caption Inside Image Bottom */}
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#F8F5EF]">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFC799]">
                        {item.category}
                      </span>
                      <h3 className="font-editorial mt-1 text-2xl font-medium leading-tight text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D9CCB8]">
                        <MapPin className="h-3 w-3 text-[#C6A66B]" />
                        <span>{item.location}</span>
                      </p>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>

        {/* Client Media Replacement Note */}
        <p className="mt-8 text-center text-xs tracking-wide text-[#5C564E]">
          Showcasing signature concepts &amp; curated visual previews. Follow{' '}
          <a
            href="https://www.instagram.com/lucknow_weddingplanner/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#A28249] underline underline-offset-4 hover:text-[#151515]"
          >
            @lucknow_weddingplanner
          </a>{' '}
          for our latest live event reels.
        </p>
      </div>

      {/* Lightbox Modal with Keyboard, Next/Prev & Video Support */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#151515]/95 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setSelectedId(null)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#C6A66B]/30 bg-[#1A1917] text-[#F8F5EF] shadow-2xl lg:grid lg:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A66B]/40 bg-[#151515]/85 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#DFC799]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Media Stage */}
              <div className="relative flex items-center justify-center bg-[#101010] lg:col-span-8">
                {selectedItem.mediaType === 'video' ? (
                  <video
                    src={assetUrl(selectedItem.src)}
                    poster={selectedItem.poster ? assetUrl(selectedItem.poster) : undefined}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[55vh] w-full object-contain lg:max-h-[82vh]"
                  />
                ) : (
                  <img
                    src={assetUrl(selectedItem.src)}
                    alt={selectedItem.alt}
                    className="max-h-[55vh] w-full object-contain lg:max-h-[82vh]"
                  />
                )}

                {/* Prev / Next Controls */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous portfolio item"
                      className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full border border-[#F8F5EF]/25 bg-[#151515]/75 p-2.5 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#DFC799]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next portfolio item"
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full border border-[#F8F5EF]/25 bg-[#151515]/75 p-2.5 text-[#F8F5EF] transition-colors hover:border-[#C6A66B] hover:text-[#DFC799]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption & Direct Enquiry Sidebar */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A66B]">
                    {selectedItem.category}
                  </span>
                  <h3 className="font-editorial mt-2 text-3xl font-medium text-[#FFFFFF]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-xs tracking-wide text-[#D9CCB8]">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A66B]" />
                    <span>{selectedItem.location}</span>
                  </p>

                  <div className="my-5 h-[1px] w-full bg-[#C6A66B]/25" />

                  <p className="text-sm leading-relaxed text-[#D9CCB8]">
                    {selectedItem.caption}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#FFFFFF]/10 pt-5">
                  <div className="flex items-center justify-between text-xs text-[#D9CCB8]">
                    <span>
                      {selectedIndex + 1} of {filteredItems.length}
                    </span>
                    <span>Use ← → keys</span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Lucknow Wedding Planner! We loved "${selectedItem.title}" (${selectedItem.category}) from your portfolio and would like to enquire for our celebration.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-[#C6A66B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151515] transition-colors hover:bg-[#DFC799]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire About This Look</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
