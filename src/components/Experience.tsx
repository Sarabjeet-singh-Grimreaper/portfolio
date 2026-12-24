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
      className="bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Headline + Massive Stat */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F04416]">
              TRACK RECORD
            </p>
            <h2 className="mt-2 font-poster text-[clamp(2.8rem,6.2vw,4.6rem)] uppercase leading-[0.9] tracking-[-0.01em] text-[#F5F5F5]">
              BUILT FAST.
              <br />
              <span className="text-[#F04416]">SHIPPED REAL.</span>
            </h2>

            <div className="mt-8">
              <p className="font-poster text-[clamp(4.4rem,10vw,6.8rem)] uppercase leading-[0.84] text-[#F04416]">
                06+<span className="text-[#F5F5F5]">.</span>
              </p>
              <p className="mt-4 max-w-[32ch] font-sans text-xs leading-relaxed text-[#A0A0A0] sm:text-sm">
                End-to-end projects shipped across AI, ML, DevOps &amp; Full Stack.
              </p>
            </div>
          </BuildReveal>

          {/* Right Open Horizontal Timeline Rows with Right-Aligned Orange Years */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.1}
            className="lg:col-span-7 lg:pt-6"
          >
            <ol className="divide-y divide-[#1B1B1B] border-y border-[#1B1B1B]">
              {EXPERIENCES.map((exp) => (
                <li
                  key={`${exp.year}-${exp.role}`}
                  className="grid grid-cols-12 items-baseline gap-4 py-6 sm:py-7"
                >
                  <div className="col-span-9 sm:col-span-10">
                    <h3 className="font-sans text-sm font-semibold text-[#F5F5F5] sm:text-base">
                      {exp.role}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#808080] sm:text-[11px]">
                      {exp.company}
                    </p>
                    {exp.detail && (
                      <p className="mt-1.5 font-sans text-xs text-[#6E6E6E] sm:text-[13px]">
                        {exp.detail}
                      </p>
                    )}
                  </div>

                  <div className="col-span-3 text-right sm:col-span-2">
                    <span className="font-poster text-xl uppercase leading-none text-[#F04416] sm:text-2xl">
                      {exp.year}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </BuildReveal>
        </div>

        {/* Bottom hairline divider */}
        <div className="mt-20 h-px w-full bg-[#1B1B1B] sm:mt-24" aria-hidden="true" />
      </div>
    </section>
  );
}
