import React, { useState, useEffect } from 'react';
import { ViewTab } from '../types';
import { getWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../utils/whatsapp';
import { OFFICIAL_EMAIL, getEmailMailtoUrl } from '../utils/email';

interface HeaderProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
}

const NAV_ITEMS: { id: ViewTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'about', label: 'About Us' },
  { id: 'sourcing', label: 'Sourcing' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappUrl = getWhatsAppUrl();
  const emailMailto = getEmailMailtoUrl();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (tab: ViewTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-[#0B1E35] text-white sticky top-0 z-50 border-b border-white/10 shadow-sm">
        {/* Desktop Direct B2B Contact Strip */}
        <div className="hidden md:block bg-[#081629] border-b border-white/10">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-9 flex items-center justify-between gap-6 text-xs text-white/80">
            <div className="flex items-center gap-2 text-white/70 whitespace-nowrap shrink-0">
              <span className="material-symbols-outlined text-[15px] text-[#F2C39E]" aria-hidden="true">
                location_on
              </span>
              <span>Ahmedabad, Gujarat, India</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact PRT Globle on WhatsApp"
                className="flex items-center gap-1.5 text-white/85 hover:text-[#25D366] transition-colors whitespace-nowrap shrink-0"
              >
                <svg className="w-3.5 h-3.5 fill-[#25D366] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
                </svg>
                <span className="font-medium tabular-nums">WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <span className="text-white/25" aria-hidden="true">|</span>

              <a
                href={emailMailto}
                aria-label="Email PRT Globle"
                className="flex items-center gap-1.5 text-white/85 hover:text-[#F2C39E] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[15px] text-[#F2C39E]" aria-hidden="true">
                  mail
                </span>
                <span className="font-medium">{OFFICIAL_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-[1280px] mx-auto h-16 md:h-[68px] px-4 md:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 rounded-lg text-white/90 hover:text-[#F2C39E] hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 cursor-pointer group select-none text-left whitespace-nowrap shrink-0"
              aria-label="PRT Globle Home"
            >
              <svg
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 md:h-9 md:w-9 shrink-0 transition-transform duration-200 group-hover:scale-105"
                aria-label="PRT Globle Logo"
              >
                <circle cx="56" cy="62" r="36" stroke="#F2C39E" strokeWidth="4.5" strokeLinecap="round" />
                <ellipse cx="56" cy="62" rx="36" ry="14" stroke="#F2C39E" strokeWidth="3.5" strokeDasharray="4 2" />
                <ellipse cx="56" cy="62" rx="16" ry="36" stroke="#F2C39E" strokeWidth="3.5" />
                <line x1="56" y1="26" x2="56" y2="98" stroke="#F2C39E" strokeWidth="3.5" />
                <line x1="20" y1="62" x2="92" y2="62" stroke="#F2C39E" strokeWidth="3.5" />
                <path
                  d="M 12 82 C 16 38, 60 16, 96 28 C 108 32, 112 44, 100 56 C 84 72, 44 80, 24 74"
                  stroke="#ffffff"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
                <path d="M 90 18 L 108 30 L 88 38 Z" fill="#ffffff" />
              </svg>
              <span className="font-headline font-extrabold text-xl md:text-[22px] tracking-tight text-white group-hover:text-[#F2C39E] transition-colors whitespace-nowrap shrink-0">
                PRT Globle
              </span>
            </button>
          </div>

          {/* Zone 2: Desktop Primary Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#F2C39E] font-semibold'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F2C39E] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] font-headline font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg transition-all duration-150 shadow-xs hover:shadow-md active:scale-[0.98] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                support_agent
              </span>
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-[#0B1E35]/75 backdrop-blur-xs animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="w-full max-w-xs h-full bg-[#0B1E35] text-white shadow-2xl border-r border-white/10 flex flex-col justify-between p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-headline font-extrabold text-lg text-white">PRT Globle</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-left px-3.5 py-3 rounded-lg font-headline text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#172C45] text-[#F2C39E]'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/15">
              <p className="text-xs font-medium text-white/60">Direct B2B Contact</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB858] text-white py-3 px-4 rounded-lg font-headline font-bold text-xs transition-colors"
              >
                <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                href={emailMailto}
                className="flex items-center justify-center gap-2 bg-[#172C45] hover:bg-white/15 border border-white/20 text-white py-3 px-4 rounded-lg font-headline font-semibold text-xs transition-colors"
              >
                <span className="material-symbols-outlined text-base text-[#F2C39E]" aria-hidden="true">
                  mail
                </span>
                <span className="truncate">{OFFICIAL_EMAIL}</span>
              </a>

              <a
                href="tel:+916353319802"
                className="flex items-center justify-center gap-2 bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] py-3 px-4 rounded-lg font-headline font-bold text-xs transition-colors"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  call
                </span>
                <span>Call {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
