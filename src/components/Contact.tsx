import { Github, Linkedin, Mail } from 'lucide-react';
import { AGENTS, CONTACT_EMAIL, SOCIAL_LINKS } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface ContactProps {
  revealed: boolean;
}

const CLUSTER_OFFSETS = [
  '-rotate-3 translate-y-0',
  'rotate-2 -translate-y-1',
  '-rotate-1 translate-y-1',
  'rotate-3 translate-y-0',
  '-rotate-2 translate-y-1',
  'rotate-1 -translate-y-0.5',
];

export function Contact({ revealed }: ContactProps) {
  const isPlaceholderEmail = CONTACT_EMAIL.toLowerCase().includes('example.com');

  return (
    <footer
      id="contact"
      data-agent-section="contact"
      data-agent-target="contact"
      className="bg-[#0A0A0A] pb-28 pt-16 sm:pb-32 sm:pt-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Big headline, availability note, email CTA */}
          <BuildReveal
            revealed={revealed}
            className="lg:col-span-5"
          >
            <p data-build-at="0" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F04416]">
              CONTACT
            </p>
            <h2 data-build-at="260" className="mt-2 font-poster text-[clamp(3rem,6.6vw,4.9rem)] uppercase leading-[0.89] tracking-[-0.01em] text-[#F5F5F5]">
              LET&apos;S WORK
              <br />
              <span className="text-[#F04416]">TOGETHER.</span>
            </h2>
            <p data-build-at="1500" className="mt-5 max-w-[34ch] font-sans text-xs leading-relaxed text-[#A8A8A8] sm:text-sm">
              Open to SDE internships, AI engineering roles, and freelance builds.
            </p>

            <div className="mt-7">
              <a data-build-at="2130"
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#F04416] px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#FF5526] sm:text-[11px]"
              >
                <span>EMAIL ME</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </BuildReveal>

          {/* Center Column: Clean icon + link stack directly on black */}
          <BuildReveal
            revealed={revealed}
            delay={0.08}
            className="lg:col-span-4"
          >
            <ul className="space-y-5">
              <li data-build-at="680">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-start gap-3.5 transition-colors"
                >
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-[#707070] transition-colors group-hover:text-[#F04416]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#666666]">
                      Email
                      {isPlaceholderEmail && (
                        <span className="ml-1.5 text-[#F04416]">(Placeholder — Replace)</span>
                      )}
                    </span>
                    <span className="mt-0.5 block break-all font-sans text-xs font-medium text-[#E0E0E0] transition-colors group-hover:text-[#F04416] sm:text-sm">
                      {CONTACT_EMAIL}
                    </span>
                  </div>
                </a>
              </li>

              {SOCIAL_LINKS.map((link, i) => {
                const Icon = link.label === 'GitHub' ? Github : Linkedin;
                return (
                  <li data-build-at={1190 + i * 510} key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3.5 transition-colors"
                    >
                      <Icon
                        className="mt-1 h-4 w-4 shrink-0 text-[#707070] transition-colors group-hover:text-[#F04416]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#666666]">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block break-all font-sans text-xs font-medium text-[#E0E0E0] transition-colors group-hover:text-[#F04416] sm:text-sm">
                          {link.display}
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </BuildReveal>

          {/* Right Column: Stacked Closing Graphic + Organic Resting Agent Pill Cluster */}
          <BuildReveal
            revealed={revealed}
            delay={0.14}
            className="lg:col-span-3 lg:text-right"
          >
            <p data-type-text data-build-at="190" className="font-poster text-[clamp(2.8rem,4.6vw,3.9rem)] uppercase leading-[0.87] text-[#F5F5F5]">
              SHIP IT
              <br />
              <span className="text-[#F04416]">FOR REAL.</span>
            </p>

            {/* Staggered resting cluster of colored agent pills */}
            <div className="mt-7 flex flex-wrap gap-2 lg:justify-end">
              {AGENTS.map((agent, idx) => (
                <span
                  data-build-at={1040 + idx * 190}
                  key={agent.id}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-[3px] font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-[#050505] shadow-[0_6px_18px_rgba(0,0,0,0.65)] ${
                    CLUSTER_OFFSETS[idx % CLUSTER_OFFSETS.length]
                  }`}
                  style={{ backgroundColor: agent.color }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#050505]/70" />
                  {agent.name}
                </span>
              ))}
            </div>
          </BuildReveal>
        </div>

        {/* Minimal copyright line */}
        <div data-build-at="2400" className="mt-20 flex flex-col justify-between gap-2 border-t border-[#161616] pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-[#575757] sm:flex-row sm:items-center sm:text-[10px]">
          <span>© 2026 Sarabjeet Singh</span>
          <span>Built with React • Vite • TypeScript • Tailwind • Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
