import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_INFO, INSTAGRAM_POSTS } from '../data/weddingData';
import { EditorialReveal } from './MotionPrimitives';
import { assetUrl } from '../utils/assetUrl';

export const InstagramSection: React.FC = () => {
  return (
    <section
      id="instagram"
      className="bg-[#151515] py-20 text-[#F8F5EF] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Header with Profile Stats from Reference Screenshots */}
        <EditorialReveal className="flex flex-col justify-between gap-8 border-b border-[#C6A66B]/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#C6A66B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A66B]">
                {BRAND_INFO.instagramHandle}
              </span>
            </div>
            <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-[#FFFFFF] sm:text-5xl">
              Real Celebrations.{' '}
              <span className="italic font-normal text-[#DFC799]">
                Unforgettable Moments.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D9CCB8] sm:text-[15px]">
              Explore live wedding entries, lotus palki processions, fireworks,
              and home decoration reels shared daily on our Instagram feed.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <div className="flex items-center gap-6 text-sm text-[#D9CCB8]">
              <div>
                <span className="font-editorial block text-2xl font-medium text-[#FFFFFF]">
                  20.7K
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A66B]">
                  Followers
                </span>
              </div>
              <span className="h-8 w-[1px] bg-[#C6A66B]/30" aria-hidden="true" />
              <div>
                <span className="font-editorial block text-2xl font-medium text-[#FFFFFF]">
                  960+
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A66B]">
                  Posts &amp; Reels
                </span>
              </div>
            </div>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#C6A66B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151515] transition-colors hover:bg-[#DFC799]"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Follow on Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </EditorialReveal>

        {/* Manually Manageable Curated Gallery */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <EditorialReveal key={post.id} delay={idx * 0.05}>
              <a
                href={post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${post.title} on Instagram`}
                className="group relative block overflow-hidden bg-[#1F1E1C]"
              >
                <img
                  src={assetUrl(post.image)}
                  alt={post.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#151515]/90 via-[#151515]/20 to-transparent p-3.5 opacity-90 transition-opacity group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#151515]/70 text-[#DFC799]">
                      <InstagramIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C6A66B]">
                      {post.category}
                    </span>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#F8F5EF]">
                      {post.title}
                    </p>
                  </div>
                </div>
              </a>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
