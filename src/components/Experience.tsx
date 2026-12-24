import { EXPERIENCES } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface ExperienceProps {
  revealed: boolean;
  reducedMotion: boolean;
}

export function Experience({ revealed, reducedMotion }: ExperienceProps) {
  return (
    <section
      id="experience"
      data-agent-section="experience"
      className="border-b border-[#1E1E1E] bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <BuildReveal revealed={revealed} reducedMotion={reducedMotion}>
          <h2 className="font-display text-[clamp(2.8rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5F5F5]">
            BUILT FAST. <span className="text-[#F04416]">SHIPPED REAL.</span>
          </h2>
        </BuildReveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Impact Stat */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.06}
            className="lg:col-span-5"
          >
            <div className="border border-[#1E1E1E] bg-[#0C0C0C] p-7 sm:p-10">
              <p className="font-display text-[clamp(4.5rem,11vw,7.5rem)] font-extrabold leading-[0.86] tracking-[-0.03em] text-[#F04416]">
                06+
              </p>
              <p className="mt-5 max-w-[30ch] font-sans text-base leading-relaxed text-[#CFCFCF] sm:text-lg">
                End-to-end projects shipped across AI, ML, DevOps &amp; Full Stack
              </p>
              <div className="mt-7 border-t border-[#1E1E1E] pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F8F8F]">
                From instrumentation &amp; data analysis to production CI &amp; AI systems.
              </div>
            </div>
          </BuildReveal>

          {/* Right Vertical Timeline */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.12}
            className="lg:col-span-7"
          >
            <ol className="relative space-y-0 border-l border-[#1E1E1E] pl-6 sm:pl-9">
              {EXPERIENCES.map((exp, idx) => (
                <li
                  key={`${exp.year}-${exp.role}`}
                  className={`relative ${
                    idx !== EXPERIENCES.length - 1 ? 'border-b border-[#1E1E1E] pb-8' : ''
                  } ${idx !== 0 ? 'pt-8' : ''}`}
                >
                  {/* Orange square timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] h-2.5 w-2.5 bg-[#F04416] sm:-left-[41px] ${
                      idx === 0 ? 'top-1.5' : 'top-[38px]'
                    }`}
                  />

                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="shrink-0 font-display text-2xl font-extrabold uppercase tracking-[0.02em] text-[#F04416] sm:w-24 sm:text-3xl">
                      {exp.year}
                    </span>

                    <div>
                      <h3 className="font-sans text-base font-semibold text-[#F5F5F5] sm:text-lg">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.1em] text-[#A3A3A3]">
                        {exp.company}
                      </p>
                      {exp.detail && (
                        <p className="mt-2 font-sans text-sm text-[#8F8F8F]">
                          {exp.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </BuildReveal>
        </div>
      </div>
    </section>
  );
}
