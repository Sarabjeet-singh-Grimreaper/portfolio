import { NAV_LINKS, SectionId } from '../data/portfolio';

interface NavbarProps {
  activeSection: SectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-30 flex justify-center px-4 sm:top-5">
      <nav
        data-agent-target="navbar"
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-4 rounded-full border border-[#222222]/90 bg-[#0A0A0A]/80 px-2.5 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-md sm:gap-6 sm:px-3"
      >
        {/* Solid orange-red circular monogram badge */}
        <a
          href="#home"
          aria-label="Sarabjeet Singh — Home"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F04416] font-poster text-xs font-normal leading-none text-[#050505] transition-transform duration-200 hover:scale-105"
        >
          S
        </a>

        <ul className="flex items-center gap-4 pr-2 sm:gap-6 sm:pr-3">
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'about' && activeSection === 'experience');
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`font-sans text-[11px] font-medium tracking-[0.02em] transition-colors sm:text-xs ${
                    isActive ? 'text-[#F5F5F5]' : 'text-[#8A8A8A] hover:text-[#F5F5F5]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
