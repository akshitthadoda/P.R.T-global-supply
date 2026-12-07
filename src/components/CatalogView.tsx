import React, { useMemo, useState } from 'react';
import { Product, FilterState, Category, ViewTab } from '../types';
import { getEmailMailtoUrl } from '../utils/email';
import { getWhatsAppUrl } from '../utils/whatsapp';

interface CatalogViewProps {
  products: Product[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  onSelectProduct: (product: Product) => void;
  onNavigateContact?: (productName?: string) => void;
  setActiveTab?: (tab: ViewTab) => void;
}

interface CategoryNav {
  id: Category;
  label: string;
}

const CATEGORY_NAV_ITEMS: CategoryNav[] = [
  { id: 'All Products', label: 'All Products' },
  { id: 'EVA Resin', label: 'EVA Resin' },
  { id: 'Color Masterbatch', label: 'Color Masterbatch' },
  { id: 'Filler Masterbatch', label: 'Filler Masterbatch' },
  { id: 'Functional & Additive Masterbatch', label: 'Functional & Additive' },
  { id: 'Paper Products', label: 'Paper Products' },
];

const ProductThumbnail: React.FC<{ src: string; alt: string; category: string }> = ({
  src,
  alt,
  category,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0B1E35] to-[#172C45] flex flex-col items-center justify-center p-6 text-center text-white/85">
        <span className="material-symbols-outlined text-4xl text-[#F2C39E] mb-2" aria-hidden="true">
          science
        </span>
        <span className="text-xs font-headline font-semibold uppercase tracking-wider text-[#F2C39E]">
          {category}
        </span>
        <span className="text-sm font-headline font-bold text-white mt-1 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
    />
  );
};

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  filterState,
  setFilterState,
  onSelectProduct,
  onNavigateContact,
}) => {
  const selectedCategory = filterState.category || 'All Products';
  const searchQuery = filterState.searchQuery;

  const setSelectedCategory = (cat: Category) => {
    setFilterState((prev) => ({ ...prev, category: cat }));
  };

  const setSearchQuery = (query: string) => {
    setFilterState((prev) => ({ ...prev, searchQuery: query }));
  };

  const setSortBy = (sortBy: FilterState['sortBy']) => {
    setFilterState((prev) => ({ ...prev, sortBy }));
  };

  // Filter and sort products based on unified filterState
  const displayProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All Products') {
      list = list.filter((p) => {
        if (selectedCategory === 'EVA Resin' || selectedCategory === 'Plastic Raw Materials') {
          return (
            p.category === 'EVA Resin' ||
            p.category === 'Plastic Raw Materials' ||
            p.name.includes('EVA')
          );
        }
        if (selectedCategory === 'Masterbatch') {
          return p.category.includes('Masterbatch');
        }
        return p.category === selectedCategory;
      });
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.specs.some(
            (s) =>
              s.property.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
          )
      );
    }

    if (filterState.sortBy === 'Name (A-Z)') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (filterState.sortBy === 'Category') {
      list.sort((a, b) => a.category.localeCompare(b.category));
    }

    return list;
  }, [products, selectedCategory, searchQuery, filterState.sortBy]);

  // Group products by category sections when viewing All Products without search or non-default sort
  const categorizedSections = useMemo(() => {
    if (
      selectedCategory !== 'All Products' ||
      searchQuery.trim() !== '' ||
      filterState.sortBy !== 'Recommended'
    ) {
      return null;
    }

    const sections = [
      {
        title: 'EVA & Polymer Resins',
        description:
          'Copolymer resins suited for extrusion coating, hot-melt adhesives, wire/cable insulation, and footwear compounding.',
        items: products.filter(
          (p) => p.category === 'EVA Resin' || p.category === 'Plastic Raw Materials'
        ),
      },
      {
        title: 'Color Masterbatch',
        description:
          'High-dispersion black, white, and custom RAL/Pantone masterbatches for consistent polymer coloration.',
        items: products.filter((p) => p.category === 'Color Masterbatch'),
      },
      {
        title: 'Filler Masterbatch',
        description:
          'High-purity calcium carbonate (CaCO3) masterbatches engineered for rigidity, thermal stability, and cost efficiency.',
        items: products.filter((p) => p.category === 'Filler Masterbatch'),
      },
      {
        title: 'Functional & Additive Masterbatch',
        description:
          'Performance-enhancing additive formulations including HALS UV stabilizers for exterior durability.',
        items: products.filter((p) => p.category === 'Functional & Additive Masterbatch'),
      },
      {
        title: 'Paper Products',
        description:
          'High-tensile unbleached kraft paper rolls and rigid coated duplex boards for industrial packaging and folding cartons.',
        items: products.filter((p) => p.category === 'Paper Products'),
      },
    ];

    return sections.filter((sec) => sec.items.length > 0);
  }, [products, selectedCategory, searchQuery, filterState.sortBy]);

  const renderProductCard = (product: Product) => (
    <article
      key={product.id}
      className="bg-white border border-[#E2E8F0] hover:border-[#0B1E35]/35 rounded-xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col h-full group hover:-translate-y-1"
    >
      {/* 1. Consistent Product Image Frame */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="w-full aspect-[16/10] overflow-hidden relative bg-[#F5F7FA] cursor-pointer block text-left focus-visible:outline-none"
        aria-label={`View specifications for ${product.name}`}
      >
        <ProductThumbnail
          src={product.image}
          alt={product.name}
          category={product.categoryBadge}
        />
        <div className="absolute inset-0 bg-[#0B1E35]/0 group-hover:bg-[#0B1E35]/10 transition-colors duration-200 pointer-events-none" />
      </button>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {/* 2. Product Category (clean unboxed metadata) */}
          <p className="text-[11px] font-headline font-bold uppercase tracking-wider text-[#172C45]/75">
            {product.categoryBadge}
          </p>

          {/* 3. Product Name */}
          <h3 className="font-headline font-bold text-lg text-[#0B1E35] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:text-[#172C45] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          {/* 4. Short Professional Description */}
          <p className="text-sm text-[#4B5563] font-body leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* 5. Scannable Key Technical Specifications (2-3 parameters) */}
          <dl className="pt-2 border-t border-[#E2E8F0] space-y-1.5 text-xs">
            {product.specs.slice(0, 3).map((spec, i) => (
              <div
                key={i}
                className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F5F9] last:border-b-0"
              >
                <dt className="text-[#64748B] font-medium shrink-0">{spec.property}</dt>
                <dd className="text-[#0B1E35] font-semibold text-right truncate tabular-nums">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 6, 7, 8. Action Controls */}
        <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5 mt-auto">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="w-full bg-[#0B1E35] hover:bg-[#172C45] text-white text-xs font-headline font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99]"
          >
            <span>View Specifications</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={getEmailMailtoUrl(product.name)}
              className="bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] text-xs font-headline font-bold py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
              title={`Email enquiry for ${product.name}`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                mail
              </span>
              <span>Email Enquiry</span>
            </a>

            <a
              href={getWhatsAppUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-headline font-bold py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
              title={`WhatsApp enquiry for ${product.name}`}
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <div className="bg-[#F5F7FA] animate-fadeIn">
      {/* Compact Navy Page Header */}
      <section className="bg-[#0B1E35] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-14 space-y-3">
          <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
            Industrial Raw Materials &amp; Supply Solutions
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-white tracking-tight">
            Product Catalogue
          </h1>
          <p className="text-sm md:text-base text-white/80 font-body max-w-2xl leading-relaxed">
            Explore our range of EVA resins, color and filler masterbatches, plastic additives, and paper products with key technical specifications for B2B buyers.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-10 space-y-8">
        {/* Search, Sort & Category Controls Bar */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 md:p-5 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <label htmlFor="catalog-search" className="sr-only">
                Search industrial products
              </label>
              <span
                className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-xl"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="catalog-search"
                type="text"
                placeholder="Search by product name, category, or technical specification..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F5F7FA] focus:bg-white border border-[#D1D5DB] rounded-lg pl-11 pr-10 py-2.5 text-sm text-[#0B1E35] placeholder-[#64748B] focus:outline-none focus:border-[#0B1E35] focus:ring-2 focus:ring-[#0B1E35]/10 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1E35] p-1 rounded cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              )}
            </div>

            {/* Sort & Count */}
            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="text-xs font-medium text-[#64748B] whitespace-nowrap tabular-nums">
                Showing <strong className="text-[#0B1E35]">{displayProducts.length}</strong> of {products.length} products
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="catalog-sort" className="text-xs font-medium text-[#64748B] whitespace-nowrap">
                  Sort:
                </label>
                <select
                  id="catalog-sort"
                  value={filterState.sortBy}
                  onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
                  className="bg-[#F5F7FA] border border-[#D1D5DB] rounded-lg px-3 py-2 text-xs font-semibold text-[#0B1E35] focus:outline-none focus:border-[#0B1E35] cursor-pointer"
                >
                  <option value="Recommended">Recommended</option>
                  <option value="Name (A-Z)">Name (A–Z)</option>
                  <option value="Category">Category</option>
                </select>
              </div>
            </div>
          </div>

          {/* Horizontal Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-[#E2E8F0] scrollbar-none"
          >
            {CATEGORY_NAV_ITEMS.map((cat) => {
              const isSelected =
                selectedCategory === cat.id ||
                (cat.id === 'EVA Resin' && selectedCategory === 'Plastic Raw Materials');
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-headline font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1E35] text-white shadow-2xs'
                      : 'bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E2E8F0]/70 hover:text-[#0B1E35]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {categorizedSections ? (
          <div className="space-y-12">
            {categorizedSections.map((sec) => (
              <section key={sec.title} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#CBD5E1] pb-3">
                  <div>
                    <h2 className="text-xl md:text-2xl font-headline font-extrabold text-[#0B1E35]">
                      {sec.title}
                    </h2>
                    <p className="text-sm text-[#4B5563] font-body mt-0.5">{sec.description}</p>
                  </div>
                  <span className="text-xs font-medium text-[#64748B] whitespace-nowrap tabular-nums">
                    {sec.items.length} {sec.items.length === 1 ? 'Product' : 'Products'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sec.items.map(renderProductCard)}
                </div>
              </section>
            ))}
          </div>
        ) : displayProducts.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-12 text-center space-y-4 max-w-lg mx-auto shadow-2xs">
            <span className="material-symbols-outlined text-5xl text-[#94A3B8]" aria-hidden="true">
              inventory_2
            </span>
            <h2 className="font-headline font-bold text-lg text-[#0B1E35]">
              No matching products found
            </h2>
            <p className="text-sm text-[#4B5563]">
              Try searching with another material name, specification keyword, or reset your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Products');
                setSearchQuery('');
              }}
              className="bg-[#0B1E35] text-white font-headline font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg hover:bg-[#172C45] transition-colors cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <section className="space-y-5">
            {selectedCategory !== 'All Products' && (
              <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-3">
                <h2 className="text-xl md:text-2xl font-headline font-extrabold text-[#0B1E35]">
                  {selectedCategory}
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All Products')}
                  className="text-xs font-headline font-bold text-[#172C45] hover:underline cursor-pointer"
                >
                  View all categories
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProducts.map(renderProductCard)}
            </div>
          </section>
        )}

        {/* Bottom Direct Assistance Banner */}
        <section className="bg-[#0B1E35] text-white rounded-2xl p-8 md:p-10 shadow-md border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mt-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-headline font-bold uppercase text-[#F2C39E] tracking-widest">
              Direct Supplier Assistance
            </p>
            <h2 className="text-2xl md:text-3xl font-headline font-extrabold text-white">
              Need Specific Grades or Technical Data?
            </h2>
            <p className="text-sm text-white/80 font-body leading-relaxed">
              Contact PRT Globle directly for product availability, technical specifications, packaging details, and commercial quotations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onNavigateContact && (
              <button
                type="button"
                onClick={() => onNavigateContact()}
                className="bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] font-headline font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  request_quote
                </span>
                <span>Request a Quote</span>
              </button>
            )}

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1FB858] text-white font-headline font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              href={getEmailMailtoUrl()}
              className="bg-[#172C45] hover:bg-white/15 border border-white/20 text-white font-headline font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-base text-[#F2C39E]" aria-hidden="true">
                mail
              </span>
              <span>Email</span>
            </a>

            <a
              href="tel:+916353319802"
              className="bg-[#172C45] hover:bg-white/15 border border-white/20 text-white font-headline font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-base text-[#F2C39E]" aria-hidden="true">
                call
              </span>
              <span>Call</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
