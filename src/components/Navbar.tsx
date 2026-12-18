import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'collection', label: 'Collection' },
  { id: 'story', label: 'Our Story' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#050505]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-editorial text-xl tracking-[0.28em] text-[#F5F3EE] whitespace-nowrap shrink-0 transition-colors hover:text-[#E4C98E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A464]"
        >
          CHRONOS
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="group relative py-1 text-xs font-medium tracking-[0.18em] text-[#A8A49B] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F5F3EE] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A464]"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C8A464] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center border border-[#C8A464]/60 bg-transparent px-5 py-2 text-xs font-medium tracking-[0.16em] text-[#E4C98E] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#E4C98E] hover:bg-[#C8A464] hover:text-[#050505] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E4C98E]"
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center text-[#F5F3EE] md:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A464]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#050505] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="py-2 text-sm tracking-[0.2em] text-[#D8D4CC] uppercase transition-colors hover:text-[#E4C98E]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="mt-2 w-full border border-[#C8A464] bg-[#C8A464] py-3 text-xs font-semibold tracking-[0.2em] text-[#050505] uppercase"
            >
              Inquire
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
