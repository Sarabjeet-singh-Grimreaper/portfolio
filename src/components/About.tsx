import { ENGINEERING_PRINCIPLES, SKILL_MATRIX } from '../data/portfolio';
import { BuildReveal } from './BuildReveal';

interface AboutProps {
  revealed: boolean;
}

export function About({ revealed }: AboutProps) {
  return (
    <section
      id="about"
      data-agent-section="about"
      data-agent-target="about"
      className="bg-[#0A0A0A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <BuildReveal revealed={revealed}>
          <p data-build-at="0" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F04416]">
            ABOUT
          </p>
          <h2 data-build-at="250" className="mt-2 font-poster text-[clamp(2.9rem,6.8vw,5rem)] uppercase leading-[0.89] tracking-[-0.01em] text-[#F5F5F5]">
            NOT JUST CODE.
            <br />
            <span className="text-[#F04416]">CODE THAT SHIPS.</span>
          </h2>

          {/* Two side-by-side bio columns beneath headline */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-b border-[#1B1B1B] pb-12 md:grid-cols-2 md:gap-12">
            <p data-build-at="660" className="max-w-[56ch] font-sans text-xs leading-[1.7] text-[#B5B5B5] sm:text-sm">
              I&apos;m Sarabjeet Singh, a Full Stack &amp; AI/ML builder currently pursuing
              my <strong className="font-semibold text-[#F5F5F5]">B.Tech. CSE</strong> at{' '}
              Quest Group of Institutions (IKGPTU), building practical systems that bridge
              software reliability with usable AI workflows.
            </p>
            <p data-build-at="910" className="max-w-[56ch] font-sans text-xs leading-[1.7] text-[#B5B5B5] sm:text-sm">
              My engineering roots started in hardware and precision instrumentation with a{' '}
              <strong className="font-semibold text-[#F5F5F5]">
                Diploma in Electronics Engineering
              </strong>{' '}
              at ISTC, CSIR-CSIO Chandigarh — shaping a disciplined, test-first mindset
              toward full-stack apps, analytics, and CI/CD automation.
            </p>
          </div>
        </BuildReveal>

        {/* Three-column editorial lower strip matching the video */}
        <div data-build-group className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Col 1: Education & Skills Matrix */}
          <BuildReveal
            revealed={revealed}
            delay={0.05}
            className="lg:col-span-5"
          >
            <p data-build-at="0" className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F04416]">
              EDUCATION &amp; SKILLS
            </p>

            <div data-build-at="340" className="mt-4 space-y-2 border-b border-[#1B1B1B] pb-5">
              <div>
                <p className="font-sans text-sm font-semibold text-[#F5F5F5]">
                  B.Tech. — Computer Science &amp; Engineering
                </p>
                <p className="font-mono text-[10px] text-[#787878]">
                  Quest Group of Institutions (IKGPTU)
                </p>
              </div>
              <div className="pt-1">
                <p className="font-sans text-sm font-semibold text-[#D8D8D8]">
                  Diploma — Electronics Engineering
                </p>
                <p className="font-mono text-[10px] text-[#787878]">
                  ISTC, CSIR-CSIO Chandigarh
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#161616]">
              {SKILL_MATRIX.map((group, i) => (
                <div
                  data-build-at={680 + i * 300}
                  key={group.category}
                  className="grid grid-cols-12 items-baseline gap-2 py-3"
                >
                  <dt className="col-span-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[#707070]">
                    {group.category}
                  </dt>
                  <dd className="col-span-8 text-right font-sans text-xs text-[#D0D0D0]">
                    {group.items.join(', ')}
                  </dd>
                </div>
              ))}
            </dl>
          </BuildReveal>

          {/* Col 2: How I Build / Engineering Principles */}
          <BuildReveal
            revealed={revealed}
            delay={0.1}
            className="lg:col-span-3"
          >
            <p data-build-at="140" className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F04416]">
              HOW I BUILD
            </p>

            <ol className="mt-4 divide-y divide-[#161616]">
              {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                <li data-build-at={520 + idx * 400} key={principle} className="flex items-baseline gap-3 py-4 first:pt-2">
                  <span className="font-mono text-[11px] font-semibold text-[#F04416]">
                    0{idx + 1}
                  </span>
                  <span className="font-sans text-sm font-medium leading-snug text-[#F0F0F0]">
                    {principle}
                  </span>
                </li>
              ))}
            </ol>
          </BuildReveal>

          {/* Col 3: Solid Orange-Red Quote Callout */}
          <BuildReveal
            revealed={revealed}
            delay={0.15}
            className="flex lg:col-span-4"
          >
            <blockquote data-build-at="920" className="flex w-full flex-col justify-between bg-[#F04416] p-7 sm:p-9">
              <p className="font-poster text-[clamp(1.75rem,3vw,2.45rem)] uppercase leading-[0.98] tracking-[-0.01em] text-[#050505]">
                &ldquo;SHIP THE FEATURE, THEN WRITE THE TEST THAT PROVES IT CAN&apos;T
                SILENTLY BREAK.&rdquo;
              </p>
              <footer className="mt-6 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#050505]/75">
                — SARABJEET
              </footer>
            </blockquote>
          </BuildReveal>
        </div>

        {/* Bottom hairline divider */}
        <div className="mt-20 h-px w-full bg-[#1B1B1B] sm:mt-24" aria-hidden="true" />
      </div>
    </section>
  );
}
