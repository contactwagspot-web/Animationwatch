import React from 'react';
import { Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'collection', label: 'Collection' },
  { id: 'story', label: 'Our Story' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-16">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row md:items-center">
          <div>
            <p className="font-editorial text-2xl tracking-[0.3em] text-[#F5F3EE]">CHRONOS</p>
            <p className="mt-2 text-sm tracking-[0.06em] text-[#9E9B93]">
              The Art of Mechanical Time.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 sm:gap-8">
            {FOOTER_LINKS.map((link, index) => (
              <React.Fragment key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNav(e, link.id)}
                  className="text-xs font-medium tracking-[0.18em] text-[#A8A49B] uppercase whitespace-nowrap transition-colors hover:text-[#E4C98E]"
                >
                  {link.label}
                </a>
                {index < FOOTER_LINKS.length - 1 && (
                  <span aria-hidden="true" className="hidden text-white/15 sm:inline">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={(e) => handleNav(e, 'contact')}
            aria-label="CHRONOS on Instagram"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] text-[#A8A49B] uppercase transition-colors hover:text-[#E4C98E]"
          >
            <Instagram className="h-4 w-4 text-[#C8A464]" strokeWidth={1.5} />
            <span>@chronos.geneve</span>
          </a>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#78756E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CHRONOS Horology Geneva. All rights reserved.</p>
          <p className="tracking-[0.12em] uppercase">Swiss Mechanical Watchmaking</p>
        </div>
      </div>
    </footer>
  );
};
