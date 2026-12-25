import { ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL, PROJECTS } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface WorkGridProps {
  revealed: boolean;
}

const WORK_SUMMARY = [
  { value: '04', label: 'Featured Builds' },
  { value: '03', label: 'Domains Covered' },
  { value: '06+', label: 'Total Shipped' },
];

export function WorkGrid({ revealed }: WorkGridProps) {
  return (
    <section
      id="work"
      data-agent-section="work"
      data-agent-target="work"
      className="bg-[#0A0A0A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <BuildReveal revealed={revealed}>
          <div className="grid grid-cols-1 items-end gap-10 pb-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p data-build-at="0" className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#F04416]">
                SELECTED WORK
              </p>
              <h2 data-build-at="240" className="mt-2 font-poster text-[clamp(3rem,7.2vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.01em] text-[#F5F5F5]">
                WORK THAT
                <br />
                <span className="text-[#F04416]">SHIPS.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p data-build-at="630" className="max-w-[44ch] font-sans text-xs leading-relaxed text-[#9C9C9C] sm:text-sm">
                Four projects spanning voice interfaces, email security, explainable
                machine learning, and college scheduling.
              </p>

              <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-[#1B1B1B] pt-5">
                {WORK_SUMMARY.map((item, i) => (
                  <div data-build-at={820 + i * 240} key={item.label}>
                    <dt className="sr-only">{item.label}</dt>
                    <dd className="font-poster text-3xl leading-none text-[#F5F5F5] sm:text-4xl">
                      {item.value}
                      <span className="text-[#F04416]">.</span>
                    </dd>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#707070]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </BuildReveal>

        {/* Open minimal 2x2 editorial grid matching the reference video */}
        <div className="grid grid-cols-1 border-t border-[#1B1B1B] md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <BuildReveal
              key={project.number}
              revealed={revealed}
              delay={idx * 0.06}
              className={`flex h-full border-b border-[#1B1B1B] ${
                idx % 2 === 0 ? 'md:border-r md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14'
              }`}
            >
              <article data-build-group className="group flex w-full flex-col justify-between py-10 sm:py-12">
                <div>
                  <div data-build-at="0" className="flex items-start justify-between gap-4">
                    <span className="font-poster text-3xl leading-none text-[#F04416] sm:text-4xl">
                      {project.number}
                    </span>
                    <span className="pt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#666666] sm:text-[10px]">
                      {project.meta}
                    </span>
                  </div>

                  <h3 data-build-at="640" className="mt-3 font-poster text-[clamp(2rem,3.6vw,3rem)] uppercase leading-[0.95] text-[#F5F5F5] transition-colors duration-200 group-hover:text-[#F04416]">
                    {project.title}
                  </h3>

                  <p data-project-copy data-type-text data-build-at="1040" className="mt-3 max-w-[56ch] font-sans text-xs leading-relaxed text-[#B5B5B5] sm:text-sm">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((bullet, i) => (
                      <li
                        data-project-copy data-type-text data-build-at={1480 + i * 470}
                        key={bullet}
                        className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-[#8C8C8C] sm:text-[13px]"
                      >
                        <span aria-hidden="true" className="text-[#F04416]">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Compact bottom hairline tag row */}
                <div className="mt-7 border-t border-[#161616] pt-4">
                  <ul data-build-at="2800"
                    className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
                    aria-label={`${project.title} stack`}
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-[10px] tracking-[0.06em] text-[#7F7F7F]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <a data-build-at="3070"
                    href={project.repository ?? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Tell me about ${project.title}`)}`}
                    className="mt-5 inline-flex min-h-10 items-center gap-2 border-b border-[#F04416]/50 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#F04416] hover:text-[#F04416] focus-visible:outline-offset-4"
                    aria-label={project.repository ? `View ${project.title} on GitHub` : `Ask Sarabjeet about ${project.title}`}
                  >
                    {project.repository ? 'VIEW ON GITHUB' : 'ASK ABOUT THIS BUILD'}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </BuildReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

