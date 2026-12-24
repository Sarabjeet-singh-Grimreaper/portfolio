import { useState } from 'react';
import { HERO_STATS } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface HeroProps {
  revealed: boolean;
  reducedMotion: boolean;
}

export function Hero({ revealed, reducedMotion }: HeroProps) {
  const portraitSrc = `${import.meta.env.BASE_URL}portrait.png`;
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="home"
      data-agent-section="home"
      className="editorial-grid-bg relative overflow-hidden border-b border-[#1E1E1E] bg-[#050505]"
    >
      {/* Oversized edge-to-edge orange-red backdrop typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 z-0 flex select-none justify-center overflow-hidden sm:top-4 lg:top-2"
      >
        <span className="font-display text-[22vw] font-extrabold uppercase leading-[0.82] tracking-[-0.04em] text-[#F04416] sm:text-[21vw] lg:text-[19.2vw] xl:text-[272px]">
          PORTFOLIO
        </span>
      </div>

      {/* Centered portrait silhouette (with graceful fallback if portrait.png is missing) */}
      <div className="pointer-events-none relative z-10 mx-auto mt-16 h-[320px] w-[72%] max-w-[340px] sm:mt-20 sm:h-[400px] sm:max-w-[380px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[90%] lg:w-[490px] lg:max-w-[520px] lg:-translate-x-1/2">
        <div
          className="relative h-full w-full"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
          }}
        >
          {!portraitError ? (
            <img
              src={portraitSrc}
              alt="Portrait of Sarabjeet Singh"
              className="h-full w-full object-cover object-top"
              loading="eager"
              onError={() => setPortraitError(true)}
            />
          ) : (
            <div
              role="img"
              aria-label="Portrait placeholder for Sarabjeet Singh"
              className="flex h-full w-full flex-col items-center justify-center border border-[#1E1E1E] bg-[#0B0B0B]"
            >
              <span className="font-display text-7xl font-extrabold uppercase tracking-[-0.04em] text-[#F04416]/80">
                SS
              </span>
              <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                /portrait.png
              </span>
            </div>
          )}

          {/* Smooth dark fade blending the bottom edge into #050505 */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(5,5,5,0.06) 0%, rgba(5,5,5,0) 32%, rgba(5,5,5,0.62) 78%, #050505 100%)',
            }}
          />
        </div>
      </div>

      {/* Foreground Hero Content Grid */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col justify-end px-5 pb-12 pt-4 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:px-14 lg:pb-14 lg:pt-48 xl:min-h-[760px]">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Identity Column */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            className="order-1 max-w-[460px] lg:col-span-5"
          >
            <p className="font-sans text-sm font-medium text-[#D4D4D4] sm:text-base">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 font-display text-[clamp(3.1rem,8.5vw,5.6rem)] font-extrabold uppercase leading-[0.89] tracking-[-0.025em] text-[#F5F5F5]">
              SARABJEET
              <br />
              SINGH
            </h1>
            <p className="mt-3 font-display text-xl font-bold uppercase tracking-[0.04em] text-[#F04416] sm:text-2xl">
              FULL STACK &amp; AI/ML BUILDER
            </p>
            <p className="mt-4 max-w-[42ch] font-sans text-sm leading-relaxed text-[#C4C4C4] sm:text-[15px]">
              Building voice-first apps, explainable ML systems, and fast full-stack
              workflows that actually ship. Full Stack Intern at AiVanta Labs &amp;
              B.Tech. CSE student.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#F04416] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#FF5722]"
              >
                <span>PLAN WITH ME</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#949494] sm:text-[11px]">
              BASED IN MOHALI, PUNJAB • OPEN TO OPPORTUNITIES
            </p>
          </BuildReveal>

          {/* Center spacer on desktop so portrait breathes cleanly */}
          <div className="hidden lg:order-2 lg:col-span-4 lg:block" aria-hidden="true" />

          {/* Right Statistics Column */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.1}
            className="order-2 lg:order-3 lg:col-span-3"
          >
            <dl className="grid grid-cols-3 gap-4 border-t border-[#1E1E1E] pt-5 lg:grid-cols-1 lg:gap-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 lg:text-right">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-4xl font-extrabold leading-none tracking-[-0.02em] text-[#F04416] sm:text-5xl lg:text-6xl">
                    {stat.value}
                  </dd>
                  <p className="mt-1.5 font-mono text-[10px] uppercase leading-snug tracking-[0.1em] text-[#A8A8A8] sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </BuildReveal>
        </div>
      </div>
    </section>
  );
}
