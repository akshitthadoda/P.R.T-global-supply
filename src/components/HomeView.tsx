import React from 'react';
import { ViewTab } from '../types';
import { getWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../utils/whatsapp';
import { getEmailMailtoUrl, OFFICIAL_EMAIL } from '../utils/email';
import heroIndustrialImage from '../assets/hero-industrial-facility.jpg';

interface HomeViewProps {
  setActiveTab: (tab: ViewTab) => void;
  setSelectedCategory?: (cat: string) => void;
}

const TRUST_PILLARS = [
  {
    num: '01',
    icon: 'factory',
    title: 'Industrial Material Focus',
    description:
      'Dedicated product portfolio spanning EVA resins, color and filler masterbatches, plastic additives, and industrial paper products.',
  },
  {
    num: '02',
    icon: 'manage_search',
    title: 'Sourcing Support',
    description:
      'Structured assistance in identifying suitable material grades and reliable supply options matched to your production requirements.',
  },
  {
    num: '03',
    icon: 'description',
    title: 'Clear Product Information',
    description:
      'Transparent descriptions, technical parameters, end-use applications, and supporting documentation shared where available.',
  },
  {
    num: '04',
    icon: 'forum',
    title: 'Direct B2B Communication',
    description:
      'Connect directly with our commercial team through WhatsApp, official business email, or telephone without unnecessary intermediaries.',
  },
  {
    num: '05',
    icon: 'support_agent',
    title: 'Responsive Business Support',
    description:
      'Timely follow-up and practical coordination from initial grade discussion through quotation and delivery planning.',
  },
  {
    num: '06',
    icon: 'business',
    title: 'B2B Oriented Approach',
    description:
      'Built specifically for manufacturers, processors, converters, distributors, and industrial procurement teams.',
  },
];

const PRODUCT_CATEGORIES = [
  {
    icon: 'science',
    title: 'EVA & Polymer Resins',
    description:
      'Copolymer resins suited for extrusion coating, compounding, hot-melt adhesives, cable insulation, and footwear applications.',
    filterKey: 'EVA Resin',
  },
  {
    icon: 'palette',
    title: 'Masterbatch Solutions',
    description:
      'High-dispersion black, white, and custom RAL/Pantone color masterbatches engineered for consistent melt performance.',
    filterKey: 'Color Masterbatch',
  },
  {
    icon: 'biotech',
    title: 'Plastic Additives',
    description:
      'Functional and UV stabilizer masterbatches formulated to improve weathering resistance and polymer processing stability.',
    filterKey: 'Functional & Additive Masterbatch',
  },
  {
    icon: 'layers',
    title: 'Filler Masterbatch',
    description:
      'High-purity calcium carbonate (CaCO3) filler masterbatches for rigidity, thermal stability, and cost efficiency.',
    filterKey: 'Filler Masterbatch',
  },
  {
    icon: 'description',
    title: 'Paper Products',
    description:
      'High-tensile industrial kraft paper rolls and coated duplex boards for heavy-duty wrapping and folding cartons.',
    filterKey: 'Paper Products',
  },
];

const INDUSTRIES = [
  {
    icon: 'precision_manufacturing',
    title: 'Plastic Processing',
    description: 'Compounding, masterbatch blending, and industrial resin processing.',
  },
  {
    icon: 'inventory_2',
    title: 'Packaging',
    description: 'Flexible packaging, pouches, protective films, and industrial wrapping.',
  },
  {
    icon: 'view_in_ar',
    title: 'Injection Moulding',
    description: 'Technical components, closures, household items, and rigid mouldings.',
  },
  {
    icon: 'oil_barrel',
    title: 'Blow Moulding',
    description: 'Hollow containers, jerrycans, bottles, and industrial drums.',
  },
  {
    icon: 'layers',
    title: 'Film Manufacturing',
    description: 'Blown films, agricultural films, shrink films, and protective liners.',
  },
  {
    icon: 'footprint',
    title: 'Footwear',
    description: 'Cross-linked EVA foam sheets, midsoles, sandals, and shoe soles.',
  },
  {
    icon: 'power',
    title: 'Cable Manufacturing',
    description: 'Wire insulation, jacketing compounds, and cable filler materials.',
  },
  {
    icon: 'description',
    title: 'Paper & Corrugated Packaging',
    description: 'Kraft paper bags, corrugated cartons, boxes, and paper converting.',
  },
];

const SOURCING_STEPS = [
  {
    step: '01',
    icon: 'manage_search',
    title: 'Understand Your Requirement',
    description:
      'Review your exact material specifications, target application, volume requirements, and delivery destination.',
  },
  {
    step: '02',
    icon: 'fact_check',
    title: 'Identify Suitable Supply Options',
    description:
      'Evaluate dependable supplier channels and match suitable raw material grades and availability.',
  },
  {
    step: '03',
    icon: 'handshake',
    title: 'Coordinate Product & Commercial Details',
    description:
      'Align technical parameters, packaging formats, commercial terms, and shipment schedules clearly.',
  },
  {
    step: '04',
    icon: 'local_shipping',
    title: 'Support the Supply Process',
    description:
      'Maintain responsive business communication and fulfillment coordination through delivery.',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({
  setActiveTab,
  setSelectedCategory,
}) => {
  const whatsappUrl = getWhatsAppUrl();
  const emailMailto = getEmailMailtoUrl();

  const handleCategoryClick = (categoryName: string) => {
    if (setSelectedCategory) {
      setSelectedCategory(categoryName);
    }
    setActiveTab('products');
  };

  return (
    <div className="animate-fadeIn">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B1E35] text-white overflow-hidden border-b border-white/10">
        {/* Subtle Architectural Background Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B1E35] via-[#0E2440] to-[#172C45]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-14 md:py-20 lg:py-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-headline font-semibold text-[#F2C39E] tracking-wider uppercase">
              PRT Globle · Industrial Raw Material Sourcing
            </p>

            <div className="space-y-3">
              <h1 className="font-headline font-extrabold text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] text-white tracking-tight leading-[1.12]">
                Your Trusted Partner for Industrial Raw Materials
              </h1>

              <p className="font-headline font-semibold text-lg sm:text-xl md:text-2xl text-[#F2C39E] tracking-tight leading-snug">
                Quality Materials. Reliable Sourcing. Global Supply.
              </p>
            </div>

            <div className="space-y-2.5 text-white/85 text-base md:text-[17px] max-w-2xl font-body leading-relaxed">
              <p>
                PRT Globle provides industrial raw material sourcing and B2B supply solutions for manufacturers, processors, converters, distributors and industrial buyers worldwide.
              </p>
              <p className="text-sm md:text-[15px] text-white/70">
                Core supply portfolio: EVA resin, color and filler masterbatch, plastic additives, and industrial paper products.
              </p>
            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleCategoryClick('All Products')}
                className="bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] font-headline font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>View Products</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('contact')}
                className="bg-[#172C45] hover:bg-white/15 text-white border border-white/25 font-headline font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Contact Us</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1FB858] text-white font-headline font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-3.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 whitespace-nowrap"
              >
                <svg className="w-[18px] h-[18px] fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
                </svg>
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Industrial Warehouse Hero Visual */}
          <div className="lg:col-span-5 relative group">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#172C45] aspect-[4/3] sm:aspect-[16/10] lg:aspect-[1.08/1] min-h-[290px]">
              <img
                src={heroIndustrialImage}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.src.includes('hero-industrial-facility.jpg')) {
                    target.src = '/hero-industrial-facility.jpg';
                  } else if (!target.src.includes('hero-industrial-facility.png')) {
                    target.src = '/hero-industrial-facility.png';
                  } else if (!target.src.includes('prt-image.png')) {
                    target.src = '/prt-image.png';
                  }
                }}
                alt="PRT Globle industrial raw materials warehouse, palletized polymer supply, and distribution logistics facility"
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              {/* Measured contrast scrims */}
              <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#0B1E35]/70 via-[#0B1E35]/20 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E35]/95 via-[#0B1E35]/35 to-transparent pointer-events-none" />

              {/* Direct B2B Desk Card Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0B1E35]/90 backdrop-blur-md border border-white/15 rounded-xl p-4 text-white shadow-xl space-y-2.5 z-10">
                <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2">
                  <span className="text-[11px] font-headline font-bold text-[#F2C39E] tracking-wider uppercase truncate">
                    B2B Material Supply Desk
                  </span>
                  <span className="text-[11px] font-headline font-semibold text-white/70 shrink-0">
                    PRT Globle
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="text-[10px] text-white/60 block uppercase tracking-wider">
                      WhatsApp Desk
                    </span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#25D366] hover:underline block truncate tabular-nums mt-0.5"
                    >
                      {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-white/60 block uppercase tracking-wider">
                      Official Email
                    </span>
                    <a
                      href={emailMailto}
                      className="font-semibold text-[#F2C39E] hover:underline block truncate mt-0.5"
                    >
                      {OFFICIAL_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY PRT GLOBLE (6 COMPANY TRUST CARDS) */}
      <section className="py-16 md:py-20 bg-[#F5F7FA]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
              Why PRT Globle
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-extrabold text-[#0B1E35] tracking-tight">
              A Practical Approach to Industrial Supply
            </h2>
            <p className="text-sm md:text-base text-[#4B5563] font-body leading-relaxed">
              We focus on clear product information, dependable sourcing coordination, and responsive communication to support industrial buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST_PILLARS.map((pillar) => (
              <article
                key={pillar.num}
                className="bg-white p-7 rounded-xl border border-[#E2E8F0] hover:border-[#0B1E35]/25 shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1E35] text-[#F2C39E] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {pillar.icon}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#94A3B8] tabular-nums">
                      {pillar.num}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-headline font-bold text-lg text-[#0B1E35] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] font-body leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE SUPPLY (PRODUCT CATEGORIES) */}
      <section className="py-16 md:py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
                What We Supply
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-extrabold text-[#0B1E35] tracking-tight">
                Industrial Material Categories
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] font-body leading-relaxed">
                Focused raw material categories supporting polymer processing, compounding, and industrial packaging.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCategoryClick('All Products')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-headline font-bold text-[#0B1E35] hover:text-[#172C45] border border-[#CBD5E1] hover:border-[#0B1E35] bg-[#F5F7FA] px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View Full Catalogue</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.map((category) => (
              <div
                key={category.title}
                className="bg-[#F5F7FA] hover:bg-white p-7 rounded-xl border border-[#E2E8F0] hover:border-[#0B1E35]/30 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-6 h-full group"
              >
                <div className="space-y-3.5">
                  <div className="w-11 h-11 bg-[#0B1E35] text-[#F2C39E] rounded-lg flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {category.icon}
                    </span>
                  </div>
                  <h3 className="font-headline font-bold text-lg text-[#0B1E35]">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] font-body leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category.filterKey)}
                    className="inline-flex items-center gap-1.5 text-xs font-headline font-bold uppercase tracking-wider text-[#0B1E35] group-hover:text-[#172C45] transition-colors cursor-pointer"
                  >
                    <span>Explore Products</span>
                    <span className="material-symbols-outlined text-base transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            ))}

            {/* 6th Balanced Card: Custom Material Enquiry */}
            <div className="bg-[#0B1E35] text-white p-7 rounded-xl border border-[#172C45] shadow-sm flex flex-col justify-between gap-6 h-full">
              <div className="space-y-3.5">
                <div className="w-11 h-11 bg-[#172C45] text-[#F2C39E] rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    request_quote
                  </span>
                </div>
                <h3 className="font-headline font-bold text-lg text-white">
                  Need a Specific Grade?
                </h3>
                <p className="text-sm text-white/75 font-body leading-relaxed">
                  Share your target specifications, MFI, VA%, GSM, or packaging requirements and our sourcing team will respond directly.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className="inline-flex items-center gap-1.5 text-xs font-headline font-bold uppercase tracking-wider text-[#F2C39E] hover:text-[#FADCC3] transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE (DARK NAVY) */}
      <section className="bg-[#0B1E35] text-white py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
              Target Sectors
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-extrabold text-white tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-sm md:text-base text-white/80 font-body leading-relaxed">
              Supplying industrial raw materials across specialized manufacturing, processing, and converting sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.title}
                className="bg-[#172C45]/75 hover:bg-[#172C45] border border-white/10 hover:border-[#F2C39E]/35 rounded-xl p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-start gap-3.5 h-full min-w-0"
              >
                <div className="w-11 h-11 bg-[#0B1E35] border border-white/10 rounded-lg flex items-center justify-center text-[#F2C39E] shrink-0">
                  <span className="material-symbols-outlined text-[22px] select-none" aria-hidden="true">
                    {industry.icon}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-headline font-bold text-base text-white leading-snug">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-white/75 font-body leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SOURCING PROCESS (4 STEPS) */}
      <section className="py-16 md:py-20 bg-[#F5F7FA]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
              Sourcing Process
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-extrabold text-[#0B1E35] tracking-tight">
              How We Work
            </h2>
            <p className="text-sm md:text-base text-[#4B5563] font-body leading-relaxed">
              A clear four-step sourcing and B2B supply coordination process built for reliability.
            </p>
          </div>

          <div className="relative">
            {/* Desktop connecting line */}
            <div
              className="hidden lg:block absolute top-11 left-[12.5%] right-[12.5%] h-px bg-[#CBD5E1] z-0"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {SOURCING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white p-6 rounded-xl border border-[#E2E8F0] hover:border-[#0B1E35]/25 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col gap-4 h-full"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1E35] text-[#F2C39E] flex items-center justify-center shrink-0">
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
                    <p className="text-sm text-[#4B5563] font-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CONTACT CALL TO ACTION */}
      <section className="pb-16 md:pb-20 bg-[#F5F7FA]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="bg-[#0B1E35] text-white rounded-2xl p-8 md:p-12 lg:p-14 border border-white/10 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
                Direct B2B Enquiries
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-extrabold text-white tracking-tight">
                Looking for the Right Industrial Material?
              </h2>
              <p className="text-sm md:text-base text-white/80 font-body leading-relaxed">
                Share your material specifications, required quantity, and delivery location with our team to receive structured sourcing support.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('contact')}
                className="bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] font-headline font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded-lg transition-all duration-150 shadow-sm hover:shadow-md active:scale-[0.98] flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  request_quote
                </span>
                <span>Request a Quote</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1FB858] text-white font-headline font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded-lg transition-all duration-150 shadow-sm hover:shadow-md active:scale-[0.98] flex items-center gap-2 whitespace-nowrap"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
                </svg>
                <span>WhatsApp Us</span>
              </a>

              <a
                href={emailMailto}
                className="bg-[#172C45] hover:bg-white/15 text-white border border-white/25 font-headline font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-3.5 rounded-lg transition-all duration-150 active:scale-[0.98] flex items-center gap-2 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-lg text-[#F2C39E]" aria-hidden="true">
                  mail
                </span>
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
