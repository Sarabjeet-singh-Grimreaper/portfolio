import { TECH_MARQUEE_ITEMS } from '../data/portfolio';

interface TechMarqueeProps {
  reducedMotion: boolean;
}

export function TechMarquee({ reducedMotion }: TechMarqueeProps) {
  return (
    <div
      data-build-group data-agent-target="marquee"
      className="bg-[#0A0A0A] py-12 sm:py-14"
    >
      <div data-build-at="0" className="mx-auto mb-5 flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F04416]">
          STACK I SHIP WITH
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C5C5C]">
          {TECH_MARQUEE_ITEMS.length} TOOLS
        </span>
      </div>

      {reducedMotion ? (
        <div
          data-build-at="300" aria-label="Technology stack"
          className="border-y border-[#1B1B1B] py-6"
        >
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6 sm:px-10 lg:px-14">
            {TECH_MARQUEE_ITEMS.map((item, idx) => (
              <span
                key={item}
                className="inline-flex items-center gap-5 font-sans text-sm font-medium text-[#9A9A9A]"
              >
                <span>{item}</span>
                {idx < TECH_MARQUEE_ITEMS.length - 1 && (
                  <span aria-hidden="true" className="text-[#F04416]/70">
                    •
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div
          aria-hidden="true"
          data-build-at="300" className="marquee-container overflow-hidden border-y border-[#1B1B1B] py-6"
        >
          <div className="marquee-track">
            {['a', 'b'].map((suffix) => (
              <div
                key={suffix}
                className="flex shrink-0 items-center"
                aria-hidden={suffix === 'b'}
              >
                {TECH_MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${suffix}-${item}`}
                    className="inline-flex items-center gap-8 pr-8 font-sans text-base font-medium tracking-[0.02em] text-[#9A9A9A]/85 sm:gap-11 sm:pr-11 sm:text-xl"
                  >
                    <span>{item}</span>
                    <span aria-hidden="true" className="text-[10px] text-[#F04416]/75">
                      •
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
