import { ENGINEERING_PRINCIPLES, SKILL_MATRIX } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface AboutProps {
  revealed: boolean;
  reducedMotion: boolean;
}

export function About({ revealed, reducedMotion }: AboutProps) {
  return (
    <section
      id="about"
      data-agent-section="about"
      className="border-b border-[#1E1E1E] bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <BuildReveal revealed={revealed} reducedMotion={reducedMotion}>
          <h2 className="font-display text-[clamp(2.8rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5F5F5]">
            NOT JUST CODE. <span className="text-[#F04416]">CODE THAT SHIPS.</span>
          </h2>
        </BuildReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Biography, Principles & Orange Callout Card */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.06}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <p className="font-sans text-base leading-relaxed text-[#CFCFCF] sm:text-[17px]">
                I&apos;m Sarabjeet Singh, a software builder who started in precision
                hardware and instrumentation before moving deep into data analytics,
                full-stack engineering, and practical AI/ML systems.
              </p>

              <div className="space-y-3 border-t border-[#1E1E1E] pt-5">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F04416]">
                    EDUCATION
                  </span>
                  <p className="font-sans text-sm font-medium text-[#F5F5F5]">
                    B.Tech. CSE — Quest Group of Institutions (IKGPTU)
                  </p>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="font-sans text-sm font-medium text-[#CFCFCF]">
                    Diploma in Electronics Engineering — ISTC, CSIR-CSIO Chandigarh
                  </p>
                </div>
              </div>

              <div className="border-t border-[#1E1E1E] pt-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                  Engineering Principles
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {ENGINEERING_PRINCIPLES.map((principle) => (
                    <li
                      key={principle}
                      className="flex items-center gap-3 font-sans text-sm font-medium text-[#E5E5E5] sm:text-[15px]"
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#F04416]" />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Solid Orange Callout Card */}
            <blockquote className="bg-[#F04416] p-6 sm:p-8">
              <p className="font-display text-2xl font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-[#050505] sm:text-3xl">
                SHIP THE FEATURE, THEN WRITE THE TEST THAT PROVES IT CAN&apos;T
                SILENTLY BREAK.
              </p>
            </blockquote>
          </BuildReveal>

          {/* Right Structured Skills Matrix */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.12}
            className="lg:col-span-7"
          >
            <div className="border border-[#1E1E1E] bg-[#0C0C0C]">
              <div className="border-b border-[#1E1E1E] px-6 py-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                  Technical Matrix
                </h3>
              </div>

              <dl className="divide-y divide-[#1E1E1E]">
                {SKILL_MATRIX.map((group) => (
                  <div
                    key={group.category}
                    className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-12 sm:items-start sm:gap-4"
                  >
                    <dt className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F04416] sm:col-span-4 sm:pt-1">
                      {group.category}
                    </dt>
                    <dd className="flex flex-wrap gap-2 sm:col-span-8">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="border border-[#242424] bg-[#070707] px-2.5 py-1 font-mono text-[11px] text-[#E5E5E5]"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </BuildReveal>
        </div>
      </div>
    </section>
  );
}
