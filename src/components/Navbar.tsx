import React from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export type SectionId = 'hero' | 'about' | 'packages' | 'why-us' | 'cta';

interface NavLinkItem {
  id: SectionId;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'packages', label: 'Packages' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'cta', label: 'Contact' },
];

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenEnquiry: () => void;
  isMenuOpen: boolean;
  onToggleMenu: (open: boolean) => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenEnquiry,
  isMenuOpen,
  onToggleMenu,
}: NavbarProps) {
  return (
    <>
      <header className="w-full min-h-[56px] flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-8 relative z-20">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="justify-self-start text-[22px] sm:text-[24px] lg:text-[26px] font-bold tracking-[0.06em] leading-none text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
        >
          AL-SAFA
        </a>

        {/* Zone 2: Center-Aligned Frosted Capsule Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex justify-self-center items-center gap-1.5 bg-white/[0.1] backdrop-blur-xl border border-white/20 rounded-full p-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`px-5 py-2.5 rounded-full text-[14px] font-medium leading-none whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? 'bg-white text-[#070709]'
                    : 'text-white hover:bg-white/15'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action / Mobile Menu */}
        <div className="justify-self-end flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="hidden md:inline-flex items-center gap-2 bg-white/[0.1] backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white rounded-full px-6 py-3.5 text-[14px] font-medium leading-none whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Enquire Now</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleMenu(true)}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center gap-2 bg-white/[0.1] backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white rounded-full px-4 py-2.5 text-[13px] font-medium leading-none whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          onClick={() => onToggleMenu(false)}
        >
          <div
            className="w-full max-w-[85vw] sm:max-w-sm h-[100dvh] bg-[#0C0D10] border-l border-white/15 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-10">
                <span className="text-[20px] font-bold tracking-[0.06em] text-white">
                  AL-SAFA
                </span>
                <button
                  type="button"
                  onClick={() => onToggleMenu(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors duration-150 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onToggleMenu(false);
                        onNavigate(link.id);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-[16px] font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-white text-[#070709]'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onToggleMenu(false);
                onOpenEnquiry();
              }}
              className="w-full inline-flex items-center justify-between bg-white text-[#070709] pl-5 pr-2 py-2 rounded-full text-[14px] font-medium hover:bg-neutral-200 transition-colors duration-150 cursor-pointer"
            >
              <span>Enquire About Umrah Packages</span>
              <span className="w-8 h-8 rounded-full bg-[#C8A45D] text-[#070709] flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
              </span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
