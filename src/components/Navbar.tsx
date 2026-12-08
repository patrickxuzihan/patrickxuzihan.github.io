import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Snowflake, X } from 'lucide-react';
import { profile } from '../data/portfolio';

interface NavbarProps {
  holidayEnabled: boolean;
  onToggleHoliday: () => void;
}

const navItems = [
  { id: 'keynote', label: 'Keynote' },
  { id: 'research', label: 'Research' },
  { id: 'work', label: 'Projects' },
  { id: 'markets', label: 'Markets' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({
  holidayEnabled,
  onToggleHoliday,
}) => {
  const [activeId, setActiveId] = useState<string>('keynote');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const offsets = navItems
        .map((item) => {
          const el = document.getElementById(item.id);
          if (!el) return null;
          return { id: item.id, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean) as { id: string; top: number }[];

      const current = offsets.find((o) => o.top >= -120 && o.top <= 340);
      if (current) {
        setActiveId(current.id);
      } else {
        const passed = [...offsets].reverse().find((o) => o.top < 200);
        if (passed) setActiveId(passed.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={[
        'sticky top-0 z-40 transition-colors duration-200',
        scrolled
          ? 'border-b border-black/[0.06] bg-[#F5F5F7]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-[#F5F5F7]/40 backdrop-blur-md',
      ].join(' ')}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left Brand */}
        <a
          href="#keynote"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('keynote');
          }}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#1D1D1F]"
        >
          <span>{profile.name}</span>
          <span className="hidden sm:inline text-xs font-normal text-[#86868B]">
            · Melbourne
          </span>
        </a>

        {/* Center / Right Links */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={[
                    'text-xs font-medium transition-colors',
                    isActive
                      ? 'text-[#1D1D1F]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleHoliday}
              aria-label="Toggle winter snowfall and holiday decorations"
              aria-pressed={holidayEnabled}
              title={holidayEnabled ? 'Turn off winter mode' : 'Turn on winter mode'}
              className={[
                'flex h-8 w-8 items-center justify-center rounded-full border transition',
                holidayEnabled
                  ? 'border-[#0071E3]/25 bg-[#0071E3]/10 text-[#0071E3] hover:bg-[#0071E3]/15'
                  : 'border-black/[0.08] bg-white/80 text-[#6E6E73] hover:text-[#1D1D1F]',
              ].join(' ')}
            >
              <Snowflake className="h-3.5 w-3.5" />
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#333336]"
            >
              <span>CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#1D1D1F] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-black/[0.06] bg-white/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={[
                  'rounded-xl px-3 py-2 text-left text-xs font-medium',
                  activeId === item.id
                    ? 'bg-[#F5F5F7] text-[#1D1D1F]'
                    : 'text-[#6E6E73]',
                ].join(' ')}
              >
                {item.label}
              </button>
            ))}
          </div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] py-2 text-xs font-medium text-white"
          >
            <span>Download CV (PDF)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  );
};
