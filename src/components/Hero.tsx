import { useState } from 'react';
import { HERO_STATS } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface HeroProps {
  revealed: boolean;
  reducedMotion: boolean;
}

export function Hero({ revealed, reducedMotion }: HeroProps) {
  const portraitSrc = `${import.meta.env.BASE_URL}portrait.png?v=cutout-2`;
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="home"
      data-agent-section="home"
      data-agent-target="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0A0A0A]"
    >
      {/*
        Scaled masthead backdrop word ("PORTFOLIO"):
        Sized with clamp() so it frames the portrait cleanly without
        overwhelming the navbar, intro copy, or right-side statistics.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[76px] z-0 flex select-none justify-center px-4 sm:top-[84px] lg:top-[104px]"
      >
        <span
          className="whitespace-nowrap font-poster text-[clamp(3.3rem,13.2vw,11.6rem)] uppercase leading-[0.86] tracking-[0.01em] text-[#F04416]/90"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 62%, rgba(0,0,0,0.16) 94%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 62%, rgba(0,0,0,0.16) 94%, rgba(0,0,0,0) 100%)',
          }}
        >
          PORTFOLIO
        </span>
      </div>

      {/*
        Central hero portrait:
        True transparent cutout preserving natural 1724x2304 proportions with
        object-contain + object-bottom so the turban rises across lower PORTFOLIO.
      */}
      <div className="pointer-events-none relative z-10 mx-auto mt-[82px] flex h-[390px] w-full max-w-[420px] items-end justify-center sm:mt-[96px] sm:h-[470px] sm:max-w-[500px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[108%] lg:max-h-[990px] lg:w-[740px] lg:max-w-[56vw] lg:-translate-x-1/2">
        {!portraitError ? (
          <img
            src={portraitSrc}
            alt="Portrait of Sarabjeet Singh"
            className="h-full w-full select-none object-contain object-bottom"
            style={{
              WebkitMaskImage:
                'radial-gradient(circle at 93% 96%, transparent 0%, transparent 6%, black 11%)',
              maskImage:
                'radial-gradient(circle at 93% 96%, transparent 0%, transparent 6%, black 11%)',
            }}
            loading="eager"
            onError={() => setPortraitError(true)}
          />
        ) : (
          <div
            role="img"
            aria-label="Portrait placeholder for Sarabjeet Singh"
            className="flex h-[70%] w-[70%] flex-col items-center justify-center border border-[#1B1B1B] bg-[#0A0A0A]"
          >
            <span className="font-poster text-8xl uppercase leading-none text-[#F04416]/85">
              SS
            </span>
            <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              /portrait.png
            </span>
          </div>
        )}

        {/* Subtle dark fade at the bottom blending cleanly into #0A0A0A */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent"
        />
      </div>

      {/* Foreground Hero Content: clear lanes on left and right away from the portrait */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-24 pt-4 sm:px-10 lg:px-14 lg:pb-20 lg:pt-44">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Identity Block */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            className="max-w-[400px] lg:col-span-4"
          >
            <p className="font-sans text-sm font-medium italic tracking-[0.01em] text-[#E5E5E5] sm:text-[15px]">
              Hello, I&apos;m
            </p>
            <h1
              data-agent-target="hero-title"
              className="mt-1 inline-block font-poster text-[clamp(3rem,6.4vw,4.9rem)] uppercase leading-[0.89] tracking-[-0.01em] text-[#F5F5F5]"
            >
              SARABJEET
              <br />
              SINGH
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[0.22em] w-[0.22em] translate-y-[-0.04em] bg-[#F04416]"
              />
            </h1>

            <p className="mt-3 font-poster text-[clamp(1.2rem,2.2vw,1.55rem)] uppercase leading-[1.04] tracking-[0.02em] text-[#F04416]">
              FULL STACK &amp;
              <br />
              AI/ML BUILDER
            </p>

            <p className="mt-4 max-w-[34ch] font-sans text-[13px] leading-[1.6] text-[#C4C4C4] sm:text-sm">
              Building voice-first apps, explainable ML systems, and fast full-stack
              workflows that actually ship. Full Stack Intern at AiVanta Labs &amp;
              B.Tech. CSE student.
            </p>

            <div className="mt-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#F04416] px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#FF5526] sm:text-[11px]"
              >
                <span>PLAN WITH ME</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#808080] sm:text-[10px]">
              BASED IN MOHALI, PUNJAB • OPEN TO OPPORTUNITIES
            </p>
          </BuildReveal>

          {/* Dedicated center column reserving open room for portrait */}
          <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />

          {/* Right Statistics Column */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.06}
            className="lg:col-span-2"
          >
            <dl className="grid grid-cols-3 gap-4 border-t border-[#1B1B1B] pt-5 lg:grid-cols-1 lg:gap-7 lg:border-t-0 lg:pt-0 lg:text-right">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-poster text-[2.2rem] leading-none tracking-[-0.01em] text-[#F04416] sm:text-[2.7rem]">
                    {stat.value}
                  </dd>
                  <p className="mt-1 font-mono text-[9px] uppercase leading-[1.35] tracking-[0.11em] text-[#9A9A9A]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </BuildReveal>
        </div>
      </div>

      {/* Bottom hairline divider */}
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14" aria-hidden="true">
        <div className="h-px w-full bg-[#1B1B1B]" />
      </div>
    </section>
  );
}
