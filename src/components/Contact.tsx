import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { AGENTS, CONTACT_EMAIL, SOCIAL_LINKS } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface ContactProps {
  revealed: boolean;
  reducedMotion: boolean;
}

export function Contact({ revealed, reducedMotion }: ContactProps) {
  return (
    <footer
      id="contact"
      data-agent-section="contact"
      className="bg-[#050505] pb-28 pt-20 sm:pb-32 sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <BuildReveal revealed={revealed} reducedMotion={reducedMotion}>
          <h2 className="font-display text-[clamp(2.8rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5F5F5]">
            LET&apos;S WORK <span className="text-[#F04416]">TOGETHER.</span>
          </h2>
        </BuildReveal>

        <div className="mt-12 grid grid-cols-1 gap-px border border-[#1E1E1E] bg-[#1E1E1E] lg:grid-cols-3">
          {/* Left Column: Headline, availability note, Email CTA */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.05}
            className="flex"
          >
            <div className="flex w-full flex-col justify-between bg-[#0C0C0C] p-7 sm:p-9">
              <div>
                <p className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-[#F5F5F5] sm:text-4xl">
                  READY TO BUILD SOMETHING USEFUL?
                </p>
                <p className="mt-4 max-w-[34ch] font-sans text-sm leading-relaxed text-[#BDBDBD] sm:text-[15px]">
                  Open to SDE internships, AI engineering roles, and freelance builds.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 bg-[#F04416] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#FF5722]"
                >
                  <span>EMAIL ME</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </BuildReveal>

          {/* Center Column: Direct Social & Email Links */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.1}
            className="flex"
          >
            <div className="flex w-full flex-col justify-center bg-[#0C0C0C] p-7 sm:p-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8F8F8F]">
                Direct Channels
              </p>

              <ul className="mt-5 divide-y divide-[#1E1E1E]">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = link.label === 'GitHub' ? Github : Linkedin;
                  return (
                    <li key={link.label} className="py-4 first:pt-0">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <Icon
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F04416]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8F8F8F]">
                              {link.label}
                            </span>
                            <span className="mt-0.5 block break-all font-sans text-sm text-[#E5E5E5] transition-colors group-hover:text-[#F04416]">
                              {link.display}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F04416]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}

                <li className="pt-4">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex items-start justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F04416]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8F8F8F]">
                          Email <span className="text-[#F04416]">(Placeholder — Replace)</span>
                        </span>
                        <span className="mt-0.5 block break-all font-mono text-xs text-[#E5E5E5] transition-colors group-hover:text-[#F04416] sm:text-[13px]">
                          {CONTACT_EMAIL}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F04416]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </BuildReveal>

          {/* Right Column: Stacked Closing Graphic + Resting Agent Pills */}
          <BuildReveal
            revealed={revealed}
            reducedMotion={reducedMotion}
            delay={0.15}
            className="flex"
          >
            <div className="flex w-full flex-col justify-between bg-[#0C0C0C] p-7 sm:p-9">
              <p className="font-display text-[clamp(3.1rem,5.2vw,4.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#F5F5F5]">
                SHIP IT
                <br />
                FOR
                <br />
                <span className="text-[#F04416]">REAL.</span>
              </p>

              <div className="mt-8 border-t border-[#1E1E1E] pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D7D7D]">
                  Build Crew — Resting
                </p>
                <div className="flex flex-wrap gap-2">
                  {AGENTS.map((agent) => (
                    <span
                      key={agent.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#222222] bg-[#070707] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#B8B8B8]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: agent.color }}
                      />
                      {agent.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </BuildReveal>
        </div>

        {/* Minimal copyright bar */}
        <div className="mt-8 flex flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373] sm:flex-row sm:items-center">
          <span>© 2026 Sarabjeet Singh — Mohali, Punjab</span>
          <span>Built with React • Vite • TypeScript • Tailwind • Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
