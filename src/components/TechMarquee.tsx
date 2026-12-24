import { TECH_MARQUEE_ITEMS } from '../data/portfolio';

interface TechMarqueeProps {
  reducedMotion: boolean;
}

export function TechMarquee({ reducedMotion }: TechMarqueeProps) {
  if (reducedMotion) {
    return (
      <div
        aria-label="Technology stack"
        className="border-b border-[#1E1E1E] bg-[#080808] py-6"
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 sm:px-8 lg:px-14">
          {TECH_MARQUEE_ITEMS.map((item, idx) => (
            <span
              key={item}
              className="inline-flex items-center gap-4 font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A3]"
            >
              <span>{item}</span>
              {idx < TECH_MARQUEE_ITEMS.length - 1 && (
                <span aria-hidden="true" className="text-[#F04416]">
                  •
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const renderGroup = (suffix: string, ariaHidden?: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden}
    >
      {TECH_MARQUEE_ITEMS.map((item) => (
        <span
          key={`${suffix}-${item}`}
          className="inline-flex items-center gap-6 pr-6 font-display text-xl font-bold uppercase tracking-[0.06em] text-[#D4D4D4]/75 sm:gap-8 sm:pr-8 sm:text-2xl"
        >
          <span>{item}</span>
          <span aria-hidden="true" className="text-[#F04416]/80">
            •
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="marquee-container overflow-hidden border-b border-[#1E1E1E] bg-[#080808] py-5 sm:py-6"
    >
      <div className="marquee-track">
        {renderGroup('a', false)}
        {renderGroup('b', true)}
      </div>
    </div>
  );
}
