import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FIRM_INFO, HEADER_NAV_LINKS } from '../data/siteData';

export function Header({ onOpenConsultation, onNavigateSection, activePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/[0.06] py-3.5'
          : 'bg-gradient-to-b from-[#080808]/90 to-transparent py-5 sm:py-6'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-6">
        {/* Top-left firm emblem & name */}
        <div className="flex items-center justify-start">
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigateSection) {
                e.preventDefault();
                onNavigateSection('#top');
              }
            }}
            className="inline-flex items-center gap-3 group focus:outline-none"
            aria-label="CRK Law Chambers Home"
          >
            <span className="w-4 h-4 rounded-full border border-[#DCA04F]/85 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
            </span>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F5F5] group-hover:text-[#DCA04F] transition-colors whitespace-nowrap">
              {FIRM_INFO.firmName}
            </span>
          </a>
        </div>

        {/* Centered floating pill navigation with balanced spacing */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center justify-center gap-2 lg:gap-4 px-5 lg:px-6 py-2 rounded-full bg-[#121212]/90 border border-white/[0.09] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
        >
          {HEADER_NAV_LINKS.map((link) => {
            const isActive = activePage === 'reviews' && link.href === '#reviews';
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (onNavigateSection) {
                    e.preventDefault();
                    onNavigateSection(link.href);
                  }
                }}
                className={`px-4 lg:px-5 py-1.5 text-[11px] lg:text-xs uppercase tracking-[0.18em] rounded-full transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-[#DCA04F] bg-white/[0.06]'
                    : 'text-[#B8B8B8] hover:text-[#F5F5F5] hover:bg-white/[0.06]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right contact info & mobile toggle */}
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.1] hover:border-[#DCA04F]/60 text-[11px] uppercase tracking-[0.16em] text-[#D0D0D0] hover:text-[#DCA04F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
            <span>{FIRM_INFO.contact.phoneShort}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#F5F5F5] hover:text-[#DCA04F] border border-white/10 rounded-full transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0E0E0E]/98 backdrop-blur-lg border-t border-white/[0.08] mt-3 px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {HEADER_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (onNavigateSection) {
                    e.preventDefault();
                    onNavigateSection(link.href);
                  }
                }}
                className="text-xs uppercase tracking-[0.18em] text-[#D0D0D0] hover:text-[#DCA04F] py-1.5 border-b border-white/[0.05]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation();
            }}
            className="w-full py-3 text-xs uppercase tracking-[0.16em] font-medium bg-[#DCA04F] text-[#080808] hover:bg-[#e7b269] transition-colors cursor-pointer"
          >
            Request Consultation
          </button>
        </div>
      )}
    </header>
  );
}
