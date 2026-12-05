import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/weddingData';
import { assetUrl } from '../utils/assetUrl';

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [videoReady, setVideoReady] = useState(false);

  // Only mount and stream the mobile hero video below md (768px)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => {
      const mobile = mediaQuery.matches;
      setIsMobileViewport(mobile);
      if (!mobile) {
        setVideoReady(false);
      }
    };
    syncViewport();
    mediaQuery.addEventListener('change', syncViewport);
    return () => mediaQuery.removeEventListener('change', syncViewport);
  }, []);

  // Ensure muted autoplay kicks in reliably on mobile browsers
  useEffect(() => {
    if (!isMobileViewport || shouldReduceMotion) return;
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setVideoReady(false);
      });
    }
  }, [isMobileViewport, shouldReduceMotion]);

  // Subtle ambient golden sparkler bokeh particles over the hero photograph
  // Respects prefers-reduced-motion and remains lightweight on mobile GPUs
  useEffect(() => {
    if (shouldReduceMotion || videoReady) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio || 1, 1.5);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + (i % 3) * 0.85,
      speedY: 0.00018 + (i % 5) * 0.00006,
      drift: (Math.random() - 0.5) * 0.00015,
      alpha: 0.25 + (i % 4) * 0.16,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (time: number) => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += p.drift + Math.sin(time * 0.0008 + p.phase) * 0.00008;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        const twinkle = 0.6 + 0.4 * Math.sin(time * 0.002 + p.phase);
        const px = p.x * width;
        const py = p.y * height;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 4.5);
        grad.addColorStop(0, `rgba(223, 199, 153, ${p.alpha * twinkle})`);
        grad.addColorStop(0.5, `rgba(198, 166, 107, ${p.alpha * 0.35 * twinkle})`);
        grad.addColorStop(1, 'rgba(198, 166, 107, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion, videoReady]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#151515] pt-24 pb-24 sm:items-center sm:pt-28 sm:pb-16"
    >
      {/* Background Visual Layer: Optimised Image Always Visible Behind Mobile Video */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#151515]">
        <img
          src={assetUrl('/images/hero-entrance.webp')}
          alt="Royal Indian bride and groom entrance with cold sparkler fountains and mist in Lucknow"
          fetchPriority="high"
          className={`h-full w-full object-cover object-center ${
            shouldReduceMotion ? '' : 'animate-kenburns'
          }`}
        />

        {/* Mobile-only hero video: stays transparent until first frame plays so image shows while loading */}
        {isMobileViewport && !shouldReduceMotion && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={assetUrl('/images/hero-entrance.webp')}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 md:hidden ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={assetUrl('/videos/hero-mobile.mp4')} type="video/mp4" />
          </video>
        )}

        {/* Subtle golden sparkler shimmer canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Multi-layer cinematic overlay for guaranteed text contrast on all viewports */}
        <div className="cinematic-vignette absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-[#151515]/35 sm:bg-gradient-to-r sm:from-[#151515]/92 sm:via-[#151515]/58 sm:to-[#151515]/25" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-[40px] leading-[1.06] font-medium text-[#FFFFFF] sm:text-6xl lg:text-[72px]"
          >
            Every Celebration Deserves a{' '}
            <span className="italic font-normal text-[#DFC799]">
              Grand Entrance.
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#D9CCB8] sm:text-lg"
          >
            {BRAND_INFO.heroSupporting}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            {/* <button
              type="button"
              onClick={() => scrollTo('experiences')}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 border border-[#F8F5EF]/45 bg-[#151515]/50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] backdrop-blur-sm transition-all hover:border-[#C6A66B] hover:text-[#DFC799] sm:border-[#C6A66B] sm:bg-[#C6A66B] sm:text-[#151515] sm:backdrop-blur-none sm:hover:border-[#DFC799] sm:hover:bg-[#DFC799] sm:hover:text-[#151515]"
            >
              <span>Explore Our Experiences</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('enquiry')}
              className="inline-flex cursor-pointer items-center justify-center border border-[#F8F5EF]/45 bg-[#151515]/50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] backdrop-blur-sm transition-all hover:border-[#C6A66B] hover:text-[#DFC799]"
            >
              Plan Your Wedding
            </button> */}
          </motion.div>

          {/* Subtle Editorial Trust Strip (Strictly factual brand facts) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-8 grid grid-cols-2 items-center border-t border-[#FFFFFF]/15 pt-4 sm:mt-10 sm:flex sm:w-fit sm:gap-8 sm:pt-5"
          >
            <div className="pr-3 sm:pr-0">
              <span className="font-editorial block text-2xl leading-none font-medium text-[#DFC799] sm:text-3xl">
                {BRAND_INFO.instagramFollowers}
              </span>
              <span className="mt-1.5 block whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.15em] text-[#D9CCB8] sm:text-[10.5px]">
                Insta Community
              </span>
            </div>

            <div className="border-l border-[#C6A66B]/30 pl-4 sm:pl-8">
              <span className="font-editorial block text-2xl leading-none font-medium text-[#DFC799] sm:text-3xl">
                {BRAND_INFO.instagramPostsCount}
              </span>
              <span className="mt-1.5 block whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.15em] text-[#D9CCB8] sm:text-[10.5px]">
                Celebration Moments
              </span>
            </div>

            <div className="hidden border-l border-[#C6A66B]/30 pl-8 sm:block">
              <span className="font-editorial block text-2xl leading-none font-medium text-[#FFFFFF] sm:text-3xl">
                Lucknow
              </span>
              <span className="mt-1.5 block whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#D9CCB8]">
                Uttar Pradesh
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to introduction"
        className="absolute right-6 bottom-8 z-10 hidden cursor-pointer flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#D9CCB8] transition-colors hover:text-[#C6A66B] lg:flex"
      >
        <span>Scroll</span>
        <span className="flex h-10 w-[1px] items-end justify-center bg-[#C6A66B]/30">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#C6A66B]" />
        </span>
      </button>
    </section>
  );
};
