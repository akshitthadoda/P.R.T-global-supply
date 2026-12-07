import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { getEmailMailtoUrl } from '../utils/email';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestQuote?: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onRequestQuote,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [product?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (product) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = getWhatsAppUrl(product.name);
  const emailUrl = getEmailMailtoUrl(product.name);

  const quoteSubject = `Official B2B Price Quote Request - ${product.name}`;
  const quoteBody = `Hello PRT Globle Team,\n\nI am requesting an official price quote for ${product.name}.\n\nPlease provide pricing details, lead times, and available supply grades.\n\nRequired Volume / Quantity:\nDelivery Location:\nCompany Name:\n\nThank you.`;
  const quoteMailUrl = getEmailMailtoUrl(product.name, quoteSubject, quoteBody);

  const handleRequestQuoteClick = () => {
    if (onRequestQuote) {
      onClose();
      onRequestQuote(product.name);
    } else {
      window.location.href = quoteMailUrl;
    }
  };

  const packagingDisplay = product.minOrderQuantity || 'Available on request';
  const sourcingDisplay = product.origin || 'Available on request';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1E35]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E2E8F0] relative flex flex-col my-auto animate-modalScaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header Bar */}
        <div className="sticky top-0 z-10 bg-[#0B1E35] text-white px-5 sm:px-7 py-4 flex items-center justify-between gap-4 border-b border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="material-symbols-outlined text-[#F2C39E] text-xl shrink-0" aria-hidden="true">
              science
            </span>
            <span className="font-headline font-bold text-xs sm:text-sm uppercase text-[#F2C39E] tracking-wider truncate">
              Product Information &amp; Technical Specifications
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product specification modal"
            className="w-9 h-9 inline-flex items-center justify-center text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 md:p-8 space-y-8 flex-1">
          {/* Two-Column Top Section (Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Column: Product Image & Commercial Details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F5F7FA] aspect-[4/3]">
                {imageError ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#0B1E35] to-[#172C45] flex flex-col items-center justify-center p-6 text-center text-white">
                    <span className="material-symbols-outlined text-4xl text-[#F2C39E] mb-2" aria-hidden="true">
                      science
                    </span>
                    <span className="text-xs font-headline uppercase tracking-wider text-[#F2C39E]">
                      {product.categoryBadge}
                    </span>
                    <span className="text-sm font-headline font-bold mt-1">{product.name}</span>
                  </div>
                ) : (
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Packaging / MOQ & Supply Sourcing Info */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg p-3.5">
                  <span className="text-[11px] font-medium text-[#64748B] block uppercase tracking-wide">
                    Packaging / MOQ
                  </span>
                  <span className="text-sm font-headline font-bold text-[#0B1E35] mt-1 block">
                    {packagingDisplay}
                  </span>
                </div>
                <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg p-3.5">
                  <span className="text-[11px] font-medium text-[#64748B] block uppercase tracking-wide">
                    Supply Sourcing
                  </span>
                  <span className="text-sm font-headline font-bold text-[#0B1E35] mt-1 block">
                    {sourcingDisplay}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Product Summary, Applications & Conversion Actions */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-headline font-bold uppercase tracking-wider text-[#172C45]/75">
                  {product.categoryBadge}
                </p>
                <h2
                  id="product-modal-title"
                  className="font-headline font-extrabold text-2xl sm:text-3xl text-[#0B1E35] leading-tight"
                >
                  {product.name}
                </h2>
                <p className="text-sm text-[#4B5563] font-body leading-relaxed pt-1">
                  {product.description}
                </p>
              </div>

              {/* Recommended Applications */}
              <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
                <h3 className="font-headline font-bold text-xs uppercase text-[#0B1E35] tracking-wider">
                  Recommended Applications
                </h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#1F2937]">
                  {product.applications.map((app, i) => (
                    <li key={i} className="inline-flex items-center gap-1.5 font-medium">
                      <span className="material-symbols-outlined text-base text-[#0B1E35]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary CTA + Direct Channels */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleRequestQuoteClick}
                  className="w-full bg-[#0B1E35] hover:bg-[#172C45] text-[#F2C39E] font-headline font-bold text-xs sm:text-sm uppercase tracking-wider py-3.5 px-5 rounded-xl transition-all duration-150 shadow-sm hover:shadow-md active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    request_quote
                  </span>
                  <span>Request a Quote</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#1FB858] text-white font-headline font-bold text-xs uppercase tracking-wide py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={emailUrl}
                    className="bg-[#F2C39E] hover:bg-[#FADCC3] text-[#0B1E35] font-headline font-bold text-xs uppercase tracking-wide py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      mail
                    </span>
                    <span>Email</span>
                  </a>

                  <a
                    href="tel:+916353319802"
                    className="bg-[#F5F7FA] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#0B1E35] font-headline font-bold text-xs uppercase tracking-wide py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      call
                    </span>
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Product Overview & Characteristics */}
          <div className="space-y-2.5 border-t border-[#E2E8F0] pt-6">
            <h3 className="font-headline font-bold text-sm uppercase text-[#0B1E35] tracking-wider">
              Product Overview &amp; Characteristics
            </h3>
            <p className="text-sm text-[#4B5563] font-body leading-relaxed whitespace-pre-line">
              {product.overview ||
                'Additional material overview and technical documentation (TDS / SDS) are available on request.'}
            </p>
          </div>

          {/* Technical Specifications Table */}
          <div className="space-y-3 border-t border-[#E2E8F0] pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="font-headline font-bold text-sm uppercase text-[#0B1E35] tracking-wider">
                Technical Specifications
              </h3>
              <span className="text-xs text-[#64748B]">
                Additional grade sheets available on request
              </span>
            </div>

            <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm font-body">
                  <thead className="bg-[#0B1E35] text-white font-headline uppercase text-xs tracking-wider">
                    <tr>
                      <th scope="col" className="py-3 px-4 font-bold">
                        Property / Parameter
                      </th>
                      <th scope="col" className="py-3 px-4 font-bold text-right">
                        Specification / Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {product.specs.length > 0 ? (
                      product.specs.map((spec, idx) => (
                        <tr
                          key={idx}
                          className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F7FA]'}
                        >
                          <td className="py-3 px-4 font-medium text-[#1F2937]">
                            {spec.property}
                          </td>
                          <td className="py-3 px-4 font-semibold text-right text-[#0B1E35] tabular-nums">
                            {spec.value || 'Available on request'}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="bg-white">
                        <td colSpan={2} className="py-3 px-4 text-[#4B5563] text-center">
                          Available on request
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#F5F7FA] border-t border-[#E2E8F0] px-5 sm:px-7 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#64748B]">
            Need specific packaging, test reports, or commercial pricing?
          </p>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <a
              href={quoteMailUrl}
              className="text-xs font-headline font-bold text-[#0B1E35] hover:underline px-3 py-2 whitespace-nowrap"
            >
              Direct Quote Email
            </a>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#0B1E35] hover:bg-[#172C45] text-white font-headline font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
