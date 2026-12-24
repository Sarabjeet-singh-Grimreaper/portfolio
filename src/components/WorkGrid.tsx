import { PROJECTS } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface WorkGridProps {
  revealed: boolean;
  reducedMotion: boolean;
}

export function WorkGrid({ revealed, reducedMotion }: WorkGridProps) {
  return (
    <section
      id="work"
      data-agent-section="work"
      className="border-b border-[#1E1E1E] bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <BuildReveal revealed={revealed} reducedMotion={reducedMotion}>
          <div className="flex flex-col justify-between gap-4 border-b border-[#1E1E1E] pb-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.8rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5F5F5]">
                WORK THAT <span className="text-[#F04416]">SHIPS.</span>
              </h2>
            </div>
            <p className="max-w-[34ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-[#9A9A9A] sm:text-right">
              Selected builds across voice-first apps, public-good NLP, explainable ML, and ERP systems.
            </p>
          </div>
        </BuildReveal>

        {/* Crisp hairline-divided 2x2 editorial grid */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#1E1E1E] bg-[#1E1E1E] md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <BuildReveal
              key={project.number}
              revealed={revealed}
              reducedMotion={reducedMotion}
              delay={idx * 0.07}
              className="flex h-full"
            >
              <article className="group flex w-full flex-col justify-between bg-[#0C0C0C] p-6 transition-colors duration-200 hover:bg-[#111111] sm:p-8 lg:p-10">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-3xl font-extrabold leading-none tracking-[-0.02em] text-[#F04416] sm:text-4xl">
                      {project.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D7D7D] sm:text-[11px]">
                      {project.meta}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.96] tracking-[-0.01em] text-[#F5F5F5] transition-colors duration-200 group-hover:text-[#F04416] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-[54ch] font-sans text-sm leading-relaxed text-[#C7C7C7] sm:text-[15px]">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#1E1E1E] pt-5">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-[#A3A3A3] sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#F04416]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Monospace tech tags */}
                <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#242424] bg-[#070707] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#D4D4D4] sm:text-[11px]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </BuildReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
