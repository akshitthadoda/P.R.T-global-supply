import React, { useState, useEffect } from 'react';
import { ViewTab } from '../types';
import { OFFICIAL_EMAIL, getEmailMailtoUrl } from '../utils/email';
import { getWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../utils/whatsapp';

interface FooterProps {
  setActiveTab: (tab: ViewTab) => void;
  onSelectCategory?: (category: string) => void;
}

const FOOTER_CATEGORIES: { label: string; filterKey: string }[] = [
  { label: 'EVA & Polymer Resins', filterKey: 'EVA Resin' },
  { label: 'Color Masterbatch', filterKey: 'Color Masterbatch' },
  { label: 'Filler Masterbatch', filterKey: 'Filler Masterbatch' },
  { label: 'Functional & Additive Masterbatch', filterKey: 'Functional & Additive Masterbatch' },
  { label: 'Paper Products', filterKey: 'Paper Products' },
];

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onSelectCategory }) => {
  const [modalType, setModalType] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalType(null);
      }
    };
    if (modalType) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalType]);

  const handleCategoryNavigate = (categoryKey: string) => {
    if (onSelectCategory) {
      onSelectCategory(categoryKey);
    }
    setActiveTab('products');
  };

  return (
    <>
      <footer className="bg-[#0B1E35] text-white pt-16 pb-24 md:pb-12 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
            {/* Column 1: Brand & Overview */}
            <div className="lg:col-span-4 space-y-4">
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="flex items-center gap-3 cursor-pointer group select-none text-left"
              >
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105"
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
                <div className="flex flex-col">
                  <span className="font-headline font-extrabold text-xl tracking-tight text-white group-hover:text-[#F2C39E] transition-colors leading-tight">
                    PRT Globle
                  </span>
                  <span className="text-xs font-medium text-[#F2C39E]">
                    Your Trusted Paper &amp; Chemical Partner
                  </span>
                </div>
              </button>
              <p className="text-white/75 text-sm leading-relaxed max-w-sm font-body">
                Industrial raw material sourcing and B2B supply solutions connecting manufacturers, processors, converters, and industrial buyers worldwide.
              </p>
            </div>

            {/* Column 2: Product Categories */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-headline font-bold text-xs uppercase text-[#F2C39E] tracking-wider">
                Product Categories
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80 font-body">
                {FOOTER_CATEGORIES.map((cat) => (
                  <li key={cat.filterKey}>
                    <button
                      type="button"
                      onClick={() => handleCategoryNavigate(cat.filterKey)}
                      className="hover:text-[#F2C39E] transition-colors text-left cursor-pointer"
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-headline font-bold text-xs uppercase text-[#F2C39E] tracking-wider">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80 font-body">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveTab('home')}
                    className="hover:text-[#F2C39E] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryNavigate('All Products')}
                    className="hover:text-[#F2C39E] transition-colors cursor-pointer"
                  >
                    Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveTab('about')}
                    className="hover:text-[#F2C39E] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveTab('sourcing')}
                    className="hover:text-[#F2C39E] transition-colors cursor-pointer"
                  >
                    Sourcing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveTab('contact')}
                    className="hover:text-[#F2C39E] transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Direct Contact */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-headline font-bold text-xs uppercase text-[#F2C39E] tracking-wider">
                Direct Contact
              </h3>
              <div className="space-y-3 text-sm text-white/80 font-body">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#F2C39E] text-lg mt-0.5 shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <span>Ahmedabad, Gujarat, India</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#F2C39E] text-lg shrink-0" aria-hidden="true">
                    call
                  </span>
                  <a
                    href="tel:+916353319802"
                    className="hover:text-[#F2C39E] transition-colors font-medium tabular-nums"
                  >
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="w-[18px] h-[18px] fill-[#25D366] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
                  </svg>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#25D366] transition-colors font-medium tabular-nums"
                  >
                    WhatsApp Business
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#F2C39E] text-lg shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <a
                    href={getEmailMailtoUrl()}
                    className="hover:text-[#F2C39E] transition-colors font-medium break-all"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/65 font-body">
            <p>© 2026 PRT Globle. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setModalType('terms')}
                className="hover:text-[#F2C39E] hover:underline transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => setModalType('privacy')}
                className="hover:text-[#F2C39E] hover:underline transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('contact')}
                className="hover:text-[#F2C39E] hover:underline transition-colors cursor-pointer"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modal for Terms / Privacy */}
      {modalType && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1E35]/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setModalType(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            className="bg-white text-[#0B1E35] rounded-2xl max-w-lg w-full p-6 md:p-8 space-y-5 shadow-2xl relative border border-[#E2E8F0] animate-modalScaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#0B1E35] text-xl" aria-hidden="true">
                  gavel
                </span>
                <h3 id="legal-modal-title" className="font-headline font-extrabold text-xl text-[#0B1E35]">
                  {modalType === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalType(null)}
                aria-label="Close dialog"
                className="w-9 h-9 inline-flex items-center justify-center text-[#4B5563] hover:text-[#0B1E35] rounded-lg hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="space-y-3.5 text-sm text-[#4B5563] font-body leading-relaxed max-h-72 overflow-y-auto pr-2">
              {modalType === 'terms' ? (
                <>
                  <p>
                    <strong className="text-[#0B1E35]">1. B2B Commercial Scope:</strong> PRT Globle operates as an industrial sourcing and supply coordination partner. Product descriptions, specifications, and grade references provided on this platform are for commercial guidance.
                  </p>
                  <p>
                    <strong className="text-[#0B1E35]">2. Inquiries &amp; Quotations:</strong> All commercial inquiries submitted via the website, email, or WhatsApp do not constitute binding sale contracts until formal proforma invoices or purchase agreements are agreed upon by both parties.
                  </p>
                  <p>
                    <strong className="text-[#0B1E35]">3. Specifications &amp; Grade Compliance:</strong> Material technical data sheets (TDS) and safety data sheets (MSDS) are available upon request for verification prior to shipment.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="text-[#0B1E35]">1. Information Collection:</strong> PRT Globle respects business client confidentiality. Information submitted via direct email or WhatsApp is used solely for responding to product inquiries and managing commercial orders.
                  </p>
                  <p>
                    <strong className="text-[#0B1E35]">2. Data Protection:</strong> We do not sell, rent, or distribute client contact details or commercial specifications to third parties, except as required for logistics and export documentation.
                  </p>
                  <p>
                    <strong className="text-[#0B1E35]">3. Direct Business Support:</strong> You may request deletion or updates to your inquiry records at any time by contacting our sales desk at {OFFICIAL_EMAIL}.
                  </p>
                </>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="bg-[#0B1E35] text-white font-headline font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-lg hover:bg-[#172C45] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
