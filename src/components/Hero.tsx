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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505]"
    >
      {/* Oversized edge-to-edge orange-red backdrop word ("PORTFOLIO") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[76px] z-0 flex select-none justify-center overflow-hidden sm:top-[72px] lg:top-[64px]"
      >
        <span
          className="whitespace-nowrap font-poster text-[23.5vw] uppercase leading-[0.82] tracking-[-0.02em] text-[#F04416] sm:text-[22.5vw] lg:text-[20.8vw] xl:text-[292px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 56%, rgba(0,0,0,0.18) 92%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 56%, rgba(0,0,0,0.18) 92%, rgba(0,0,0,0) 100%)',
          }}
        >
          PORTFOLIO
        </span>
      </div>

      {/* Central portrait layered cleanly over "PORTFOLIO" with cinematic dark vignette fade */}
      <div className="pointer-events-none relative z-10 mx-auto mt-24 h-[320px] w-[76%] max-w-[330px] sm:mt-28 sm:h-[410px] sm:max-w-[390px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[86%] lg:w-[460px] lg:max-w-[500px] lg:-translate-x-1/2">
        <div
          className="relative h-full w-full"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 82% at 50% 44%, #000 50%, rgba(0,0,0,0.75) 68%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 68% 82% at 50% 44%, #000 50%, rgba(0,0,0,0.75) 68%, transparent 100%)',
          }}
        >
          {!portraitError ? (
            <img
              src={portraitSrc}
              alt="Portrait of Sarabjeet Singh"
              className="h-full w-full object-cover object-[52%_24%] contrast-[1.08] brightness-[0.88] saturate-[0.82]"
              loading="eager"
              onError={() => setPortraitError(true)}
            />
          ) : (
            <div
              role="img"
              aria-label="Portrait placeholder for Sarabjeet Singh"
              className="flex h-full w-full flex-col items-center justify-center border border-[#1B1B1B] bg-[#0A0A0A]"
            >
              <span className="font-poster text-8xl uppercase leading-none text-[#F04416]/85">
                SS
              </span>
              <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                /portrait.png
              </span>
            </div>
          )}

          {/* Subtle bottom dark fade into pure #050505 */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(5,5,5,0.1) 0%, rgba(5,5,5,0) 28%, rgba(5,5,5,0.42) 72%, #050505 100%)',
            }}
          />
        </div>
      </div>

      {/* Foreground Hero Layout */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-20 pt-2 sm:px-10 lg:px-14 lg:pb-16 lg:pt-48">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Identity Block */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            className="max-w-[430px] lg:col-span-5"
          >
            <p className="font-sans text-sm font-medium italic tracking-[0.01em] text-[#E5E5E5] sm:text-[15px]">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 font-poster text-[clamp(3.3rem,8.4vw,5.4rem)] uppercase leading-[0.89] tracking-[-0.01em] text-[#F5F5F5]">
              SARABJEET
              <br />
              SINGH
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[0.22em] w-[0.22em] translate-y-[-0.04em] bg-[#F04416]"
              />
            </h1>

            <p className="mt-3 font-poster text-[clamp(1.25rem,2.6vw,1.65rem)] uppercase leading-[1.04] tracking-[0.02em] text-[#F04416]">
              FULL STACK &amp;
              <br />
              AI/ML BUILDER
            </p>

            <p className="mt-4 max-w-[38ch] font-sans text-[13px] leading-[1.6] text-[#B8B8B8] sm:text-sm">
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

            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E6E6E] sm:text-[10px]">
              BASED IN MOHALI, PUNJAB • OPEN TO OPPORTUNITIES
            </p>
          </BuildReveal>

          {/* Center open breathing room for portrait on desktop */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />

          {/* Right Compact Orange Statistics */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.12}
            className="lg:col-span-2"
          >
            <dl className="grid grid-cols-3 gap-4 pt-2 lg:grid-cols-1 lg:gap-7 lg:text-right">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-poster text-[2.4rem] leading-none tracking-[-0.01em] text-[#F04416] sm:text-[2.9rem] lg:text-[2.7rem]">
                    {stat.value}
                  </dd>
                  <p className="mt-1 font-mono text-[9px] uppercase leading-[1.35] tracking-[0.12em] text-[#7D7D7D]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </BuildReveal>
        </div>
      </div>

      {/* Bottom hairline divider matching editorial flow */}
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14" aria-hidden="true">
        <div className="h-px w-full bg-[#1B1B1B]" />
      </div>
    </section>
  );
}
