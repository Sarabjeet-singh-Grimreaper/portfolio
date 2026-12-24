import { NAV_LINKS, SectionId } from '../data/portfolio';

interface NavbarProps {
  activeSection: SectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1E1E1E] bg-[#050505]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        {/* Orange geometric monogram */}
        <a
          href="#home"
          aria-label="Sarabjeet Singh — Home"
          className="group inline-flex items-center gap-2.5"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:scale-105"
          >
            <rect x="2" y="2" width="28" height="28" stroke="#F04416" strokeWidth="2" />
            <path d="M9 11H23L19 16H9V11Z" fill="#F04416" />
            <path d="M13 16H23V21H9L13 16Z" fill="#F04416" />
          </svg>
          <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3] sm:inline">
            SS / 26
          </span>
        </a>

        {/* Nav links */}
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-5 sm:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'about' && activeSection === 'experience');
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`relative font-mono text-[11px] uppercase tracking-[0.15em] transition-colors sm:text-xs ${
                      isActive ? 'text-[#F04416]' : 'text-[#B3B3B3] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
