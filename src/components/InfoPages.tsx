import React, { useState } from 'react';
import { ViewTab } from '../types';
import { getWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../utils/whatsapp';
import { OFFICIAL_EMAIL, getEmailMailtoUrl } from '../utils/email';
import { EnquiryForm } from './EnquiryForm';

interface InfoPagesProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  preselectedProduct?: string;
}

const SOURCING_PROCESS_STEPS = [
  {
    step: '01',
    icon: 'manage_search',
    title: 'Understand Your Requirement',
    description:
      'Review your material grade, technical parameters, volume estimate, and application needs.',
  },
  {
    step: '02',
    icon: 'fact_check',
    title: 'Identify Suitable Supply Options',
    description:
      'Match requirements with dependable polymer, masterbatch, and paper supply channels.',
  },
  {
    step: '03',
    icon: 'handshake',
    title: 'Coordinate Product & Commercial Details',
    description:
      'Align specifications, available technical documentation, packaging formats, and commercial terms.',
  },
  {
    step: '04',
    icon: 'local_shipping',
    title: 'Support the Supply Process',
    description:
      'Provide clear, responsive communication and coordination through shipment and delivery.',
  },
];

export const InfoPages: React.FC<InfoPagesProps> = ({
  activeTab,
  setActiveTab,
  preselectedProduct = '',
}) => {
  const [aboutImgError, setAboutImgError] = useState(false);
  const whatsappUrl = getWhatsAppUrl();
  const emailMailto = getEmailMailtoUrl();

  if (activeTab === 'contact') {
    return (
      <div className="bg-[#F5F7FA] animate-fadeIn">
        {/* Compact Navy Page Header */}
        <section className="bg-[#0B1E35] text-white border-b border-white/10">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-14 space-y-3">
            <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
              Get in Touch
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-white tracking-tight">
              Contact PRT Globle
            </h1>
            <p className="text-sm md:text-base text-white/80 font-body max-w-2xl leading-relaxed">
              Submit a structured product enquiry or connect directly with our commercial team via WhatsApp, official email, or phone.
            </p>
          </div>
        </section>

        {/* Main Contact Grid: Enquiry Form + Direct Channels */}
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Structured B2B Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm initialProduct={preselectedProduct} />
            </div>

            {/* Right: Direct Communication Channels */}
            <div className="lg:col-span-5 space-y-5">
              {/* WhatsApp Direct */}
              <div className="bg-white border-2 border-[#25D366]/70 rounded-2xl p-6 shadow-xs space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-headline font-bold uppercase text-[#16A34A] tracking-wider">
                      Official WhatsApp Business
                    </p>
                    <h2 className="text-xl font-headline font-extrabold text-[#0B1E35]">
                      WhatsApp Enquiry
                    </h2>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-bold text-[#0B1E35] hover:text-[#16A34A] transition-colors block tabular-nums"
                    >
                      {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>
                  <div className="w-11 h-11 bg-[#25D366]/15 rounded-xl flex items-center justify-center text-[#25D366] shrink-0">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
                    </svg>
                  </div>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Chat directly with PRT Globle for rapid grade checks, technical questions, and sourcing inquiries.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#1FB858] text-white font-headline font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <span>Open WhatsApp</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>

              {/* Email Direct */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-wider">
                      Official Business Email
                    </p>
                    <h2 className="text-xl font-headline font-extrabold text-[#0B1E35]">
                      Email Enquiry
                    </h2>
                    <a
                      href={emailMailto}
                      className="text-base font-bold text-[#0B1E35] hover:underline block break-all"
                    >
                      {OFFICIAL_EMAIL}
                    </a>
                  </div>
                  <div className="w-11 h-11 bg-[#0B1E35] text-[#F2C39E] rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      mail
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Send technical data requests, RFQs, or supply inquiries directly to our commercial inbox.
                </p>
                <a
                  href={emailMailto}
                  className="w-full bg-[#0B1E35] hover:bg-[#172C45] text-white font-headline font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-base text-[#F2C39E]" aria-hidden="true">
                    mail
                  </span>
                  <span>Send Direct Email</span>
                </a>
              </div>

              {/* Phone & Office Location */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-wider">
                      Direct Phone Desk
                    </p>
                    <h2 className="text-xl font-headline font-extrabold text-[#0B1E35]">
                      Telephone &amp; Office
                    </h2>
                    <a
                      href="tel:+916353319802"
                      className="text-lg font-bold text-[#0B1E35] hover:underline block tabular-nums"
                    >
                      {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>
                  <div className="w-11 h-11 bg-[#F2C39E] text-[#0B1E35] rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      call
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#4B5563] pt-1 border-t border-[#E2E8F0]">
                  <span className="material-symbols-outlined text-lg text-[#0B1E35]" aria-hidden="true">
                    location_on
                  </span>
                  <span>Ahmedabad, Gujarat, India</span>
                </div>
                <a
                  href="tel:+916353319802"
                  className="w-full bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] font-headline font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    call
                  </span>
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'about') {
    return (
      <div className="bg-[#F5F7FA] animate-fadeIn">
        {/* Compact Navy Header */}
        <section className="bg-[#0B1E35] text-white border-b border-white/10">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-14 space-y-3">
            <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
              Corporate Profile
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-white tracking-tight">
              About PRT Globle
            </h1>
            <p className="text-sm md:text-base text-white/80 font-body max-w-2xl leading-relaxed">
              Industrial sourcing and B2B supply partner for polymer raw materials, color and filler masterbatches, plastic additives, and paper products.
            </p>
          </div>
        </section>

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 space-y-12">
          {/* Corporate Overview Grid */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 md:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B1E35] aspect-[4/3]">
              {aboutImgError ? (
                <div className="w-full h-full bg-gradient-to-br from-[#0B1E35] to-[#172C45] flex flex-col items-center justify-center p-6 text-center text-white">
                  <span className="material-symbols-outlined text-5xl text-[#F2C39E] mb-2" aria-hidden="true">
                    factory
                  </span>
                  <span className="font-headline font-bold text-lg">PRT Globle</span>
                  <span className="text-xs text-white/75 mt-1">Industrial Material Sourcing</span>
                </div>
              ) : (
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6YJ2bvm7f3-aYIUBlCvPJ4pIzuE6z2PImru7k35EKOM-Wc-GR_-hmCUwGmvWoW_TdR3POZ00vAEEDvxJ9gR8Ha1oO4yRMZHSXeqgk72dkUjyfgjg2EeJ5MwJNRZ0duvxQRXrJvZvuoHgeweQSHyXqeq_wI7qYbnkhVuyhN4UF2aPMn3RV47MjPmVNB6QwC5mdhH3SVmpUIA1m3uctnmM7rGULrTDxSdLRq4eGHQrzeCBzRP6RkUb4TQ"
                  alt="Industrial petrochemical and polymer processing facility"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setAboutImgError(true)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
                Industrial Expertise
              </p>
              <h2 className="text-2xl sm:text-3xl font-headline font-extrabold text-[#0B1E35]">
                Industrial Raw Materials &amp; Sourcing Support
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] font-body leading-relaxed">
                PRT Globle connects polymer resin manufacturers, masterbatch producers, and paper mills with industrial processing clients worldwide.
              </p>
              <p className="text-sm md:text-base text-[#4B5563] font-body leading-relaxed">
                Our B2B team provides structured product information, direct communication, and practical material selection assistance to help manufacturers and distributors source suitable grades reliably.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className="bg-[#0B1E35] hover:bg-[#172C45] text-[#F2C39E] font-headline font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Contact Our Sales Team
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className="bg-[#F5F7FA] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#0B1E35] font-headline font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Browse Products
                </button>
              </div>
            </div>
          </div>

          {/* Our Business Approach */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
                How We Operate
              </p>
              <h2 className="text-2xl sm:text-3xl font-headline font-extrabold text-[#0B1E35]">
                Our Business Approach
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: 'category',
                  title: 'Product Focus',
                  text: 'Dedicated portfolio covering industrial polymer resins, masterbatch solutions, additives, and paper products.',
                },
                {
                  icon: 'hub',
                  title: 'Sourcing Coordination',
                  text: 'Connecting industrial buyers with dependable material grades and verified production channels.',
                },
                {
                  icon: 'description',
                  title: 'Product Information',
                  text: 'Structured descriptions, end-use applications, and technical documentation shared where available.',
                },
                {
                  icon: 'chat',
                  title: 'Direct Communication',
                  text: 'Accessible B2B commercial support through WhatsApp, official business email, and direct phone.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-2xs space-y-3 h-full"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#0B1E35] text-[#F2C39E] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-headline font-bold text-base text-[#0B1E35]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'sourcing') {
    return (
      <div className="bg-[#F5F7FA] animate-fadeIn">
        {/* Compact Navy Header */}
        <section className="bg-[#0B1E35] text-white border-b border-white/10">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-14 space-y-3">
            <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
              Supply Chain
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-white tracking-tight">
              Globle Direct Sourcing
            </h1>
            <p className="text-sm md:text-base text-white/80 font-body max-w-2xl leading-relaxed">
              Connecting industrial manufacturers and processors with dependable raw material supply channels worldwide.
            </p>
          </div>
        </section>

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 space-y-12">
          {/* 3 Capabilities */}
          <div className="bg-[#0B1E35] text-white rounded-2xl p-8 md:p-10 border border-white/10 shadow-md grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-lg bg-[#172C45] border border-white/10 flex items-center justify-center text-[#F2C39E]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  public
                </span>
              </div>
              <h2 className="font-headline font-bold text-lg text-[#F2C39E]">
                International Logistics
              </h2>
              <p className="text-sm text-white/80 font-body leading-relaxed">
                Supporting standard commercial shipping arrangements and Incoterms across major industrial freight corridors.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-lg bg-[#172C45] border border-white/10 flex items-center justify-center text-[#F2C39E]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  warehouse
                </span>
              </div>
              <h2 className="font-headline font-bold text-lg text-[#F2C39E]">
                Supply Network
              </h2>
              <p className="text-sm text-white/80 font-body leading-relaxed">
                Established sourcing relationships with polymer resin producers, masterbatch compounding plants, and paper mills.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-lg bg-[#172C45] border border-white/10 flex items-center justify-center text-[#F2C39E]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  article
                </span>
              </div>
              <h2 className="font-headline font-bold text-lg text-[#F2C39E]">
                Documentation Support
              </h2>
              <p className="text-sm text-white/80 font-body leading-relaxed">
                Clear commercial communication, packing details, shipping documentation, and product specification sheets where available.
              </p>
            </div>
          </div>

          {/* 4-Step Sourcing Process */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
                Step-by-Step Workflow
              </p>
              <h2 className="text-2xl sm:text-3xl font-headline font-extrabold text-[#0B1E35]">
                Our Four-Step Sourcing Process
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SOURCING_PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-2xs space-y-4 h-full flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1E35] text-[#F2C39E] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {item.icon}
                      </span>
                    </div>
                    <span className="text-xs font-headline font-bold text-[#172C45]/70 uppercase tracking-wider tabular-nums">
                      Step {item.step}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-headline font-bold text-base text-[#0B1E35] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-headline font-extrabold text-[#0B1E35]">
                Have a Specific Material Requirement?
              </h2>
              <p className="text-sm text-[#4B5563]">
                Submit your technical parameters and quantity to begin a direct sourcing discussion.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('contact')}
              className="bg-[#0B1E35] hover:bg-[#172C45] text-[#F2C39E] font-headline font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit Material Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
