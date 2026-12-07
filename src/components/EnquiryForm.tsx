import React, { useState, useEffect } from 'react';
import { EnquiryFormData } from '../types';
import { PRODUCTS } from '../data/products';
import { getEmailMailtoUrl, OFFICIAL_EMAIL } from '../utils/email';
import { getWhatsAppUrl } from '../utils/whatsapp';

interface EnquiryFormProps {
  initialProduct?: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormData, string>>;

const INITIAL_FORM: EnquiryFormData = {
  customerName: '',
  companyName: '',
  email: '',
  phone: '',
  productRequired: '',
  quantity: '',
  deliveryLocation: '',
  specifications: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,20}$/;

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ initialProduct = '' }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    ...INITIAL_FORM,
    productRequired: initialProduct,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<{
    subject: string;
    body: string;
    mailtoUrl: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setFormData((prev) => ({ ...prev, productRequired: initialProduct }));
      setPreparedSummary(null);
      setErrors((prev) => ({ ...prev, productRequired: undefined }));
    }
  }, [initialProduct]);

  const validate = (data: EnquiryFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.customerName.trim() || data.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!data.companyName.trim() || data.companyName.trim().length < 2) {
      nextErrors.companyName = 'Please enter your company name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your business email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone or WhatsApp number.';
    } else if (!PHONE_REGEX.test(data.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number (7–20 digits).';
    }
    if (!data.productRequired.trim()) {
      nextErrors.productRequired = 'Please select the required product.';
    }
    if (!data.quantity.trim()) {
      nextErrors.quantity = 'Please enter the estimated quantity (e.g., 2 Metric Tons).';
    }
    if (!data.deliveryLocation.trim()) {
      nextErrors.deliveryLocation = 'Please enter the delivery city, port, or country.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof EnquiryFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildFormattedEnquiry = (data: EnquiryFormData) => {
    const subject = `B2B Product Enquiry - ${data.productRequired} (${data.companyName.trim()})`;
    const body = [
      'Hello PRT Globle Team,',
      '',
      'Please review my industrial material enquiry below:',
      '',
      `Customer Name: ${data.customerName.trim()}`,
      `Company Name: ${data.companyName.trim()}`,
      `Email: ${data.email.trim()}`,
      `Phone Number: ${data.phone.trim()}`,
      `Product Required: ${data.productRequired.trim()}`,
      `Required Quantity: ${data.quantity.trim()}`,
      `Delivery Location: ${data.deliveryLocation.trim()}`,
      `Additional Specifications: ${
        data.specifications.trim() || 'None specified (please share standard grade options)'
      }`,
      '',
      'Please share product availability, technical specifications, and commercial quotation.',
      '',
      'Thank you.',
    ].join('\n');

    return {
      subject,
      body,
      mailtoUrl: getEmailMailtoUrl(data.productRequired, subject, body),
      whatsappUrl: getWhatsAppUrl(undefined, body),
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formatted = buildFormattedEnquiry(formData);
    setPreparedSummary(formatted);
    setCopied(false);

    // Open user's configured default email client with pre-filled enquiry
    window.location.href = formatted.mailtoUrl;
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${OFFICIAL_EMAIL}\nSubject: ${preparedSummary.subject}\n\n${preparedSummary.body}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFormData({ ...INITIAL_FORM });
    setErrors({});
    setPreparedSummary(null);
    setCopied(false);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="space-y-1.5 border-b border-[#E2E8F0] pb-5">
        <p className="text-xs font-headline font-bold uppercase text-[#172C45]/75 tracking-widest">
          Request a Quote
        </p>
        <h2 className="text-2xl font-headline font-extrabold text-[#0B1E35]">
          Industrial Material Enquiry Form
        </h2>
        <p className="text-sm text-[#4B5563] font-body leading-relaxed">
          Complete your requirement details below to prepare a structured enquiry for email or WhatsApp dispatch to our sales desk.
        </p>
      </div>

      {preparedSummary && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#F5F7FA] border border-[#0B1E35]/20 rounded-xl p-5 space-y-4 animate-fadeIn"
        >
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-[#0B1E35] text-2xl shrink-0 mt-0.5" aria-hidden="true">
              mark_email_read
            </span>
            <div className="space-y-1">
              <h3 className="font-headline font-bold text-base text-[#0B1E35]">
                Enquiry Ready to Send
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Your enquiry has been validated and opened in your default email app addressed to{' '}
                <strong className="text-[#0B1E35]">{OFFICIAL_EMAIL}</strong>. Please click Send in your email client to complete delivery, or send the exact same enquiry directly via WhatsApp below.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={preparedSummary.mailtoUrl}
              className="bg-[#0B1E35] hover:bg-[#172C45] text-white font-headline font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base text-[#F2C39E]" aria-hidden="true">
                mail
              </span>
              <span>Open Email App Again</span>
            </a>

            <a
              href={preparedSummary.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1FB858] text-white font-headline font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.415C6.513 3.37 1.83 8.054 1.828 13.914c0 2.119.555 4.184 1.61 5.998L1.6 22.8l3.003-.787a10.51 10.51 0 005.443 1.503h.005c5.856 0 10.54-4.743 10.542-10.603 0-2.833-1.102-5.492-3.104-7.493a10.485 10.485 0 00-7.489-3.09" />
              </svg>
              <span>Send via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="bg-white hover:bg-[#E2E8F0]/60 border border-[#CBD5E1] text-[#0B1E35] font-headline font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-medium text-[#64748B] hover:text-[#0B1E35] px-2 py-2 cursor-pointer"
            >
              Clear Form
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Customer Name */}
          <div>
            <label htmlFor="enquiry-customerName" className="label-industrial">
              Customer Name <span className="text-red-600">*</span>
            </label>
            <input
              id="enquiry-customerName"
              name="customerName"
              type="text"
              autoComplete="name"
              placeholder="e.g., Rajesh Patel"
              value={formData.customerName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.customerName)}
              aria-describedby={errors.customerName ? 'err-customerName' : undefined}
              className={`input-industrial ${errors.customerName ? 'input-industrial-error' : ''}`}
            />
            {errors.customerName && (
              <p id="err-customerName" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.customerName}
              </p>
            )}
          </div>

          {/* Company Name */}
          <div>
            <label htmlFor="enquiry-companyName" className="label-industrial">
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="enquiry-companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              placeholder="e.g., Apex Packaging Industries"
              value={formData.companyName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.companyName)}
              aria-describedby={errors.companyName ? 'err-companyName' : undefined}
              className={`input-industrial ${errors.companyName ? 'input-industrial-error' : ''}`}
            />
            {errors.companyName && (
              <p id="err-companyName" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.companyName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="enquiry-email" className="label-industrial">
              Business Email <span className="text-red-600">*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              className={`input-industrial ${errors.email ? 'input-industrial-error' : ''}`}
            />
            {errors.email && (
              <p id="err-email" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="enquiry-phone" className="label-industrial">
              Phone / WhatsApp Number <span className="text-red-600">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
              className={`input-industrial ${errors.phone ? 'input-industrial-error' : ''}`}
            />
            {errors.phone && (
              <p id="err-phone" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Product Required */}
          <div className="sm:col-span-2">
            <label htmlFor="enquiry-productRequired" className="label-industrial">
              Product Required <span className="text-red-600">*</span>
            </label>
            <select
              id="enquiry-productRequired"
              name="productRequired"
              value={formData.productRequired}
              onChange={handleChange}
              aria-invalid={Boolean(errors.productRequired)}
              aria-describedby={errors.productRequired ? 'err-productRequired' : undefined}
              className={`input-industrial ${errors.productRequired ? 'input-industrial-error' : ''}`}
            >
              <option value="">Select an industrial material...</option>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.categoryBadge})
                </option>
              ))}
              <option value="Other / Custom Industrial Raw Material">
                Other / Custom Industrial Raw Material
              </option>
            </select>
            {errors.productRequired && (
              <p id="err-productRequired" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.productRequired}
              </p>
            )}
          </div>

          {/* Required Quantity */}
          <div>
            <label htmlFor="enquiry-quantity" className="label-industrial">
              Required Quantity <span className="text-red-600">*</span>
            </label>
            <input
              id="enquiry-quantity"
              name="quantity"
              type="text"
              placeholder="e.g., 5 Metric Tons / 500 kg"
              value={formData.quantity}
              onChange={handleChange}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? 'err-quantity' : undefined}
              className={`input-industrial ${errors.quantity ? 'input-industrial-error' : ''}`}
            />
            {errors.quantity && (
              <p id="err-quantity" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.quantity}
              </p>
            )}
          </div>

          {/* Delivery Location */}
          <div>
            <label htmlFor="enquiry-deliveryLocation" className="label-industrial">
              Delivery Location <span className="text-red-600">*</span>
            </label>
            <input
              id="enquiry-deliveryLocation"
              name="deliveryLocation"
              type="text"
              placeholder="City, Port, or Country"
              value={formData.deliveryLocation}
              onChange={handleChange}
              aria-invalid={Boolean(errors.deliveryLocation)}
              aria-describedby={errors.deliveryLocation ? 'err-deliveryLocation' : undefined}
              className={`input-industrial ${errors.deliveryLocation ? 'input-industrial-error' : ''}`}
            />
            {errors.deliveryLocation && (
              <p id="err-deliveryLocation" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.deliveryLocation}
              </p>
            )}
          </div>

          {/* Additional Specifications */}
          <div className="sm:col-span-2">
            <label htmlFor="enquiry-specifications" className="label-industrial">
              Additional Specifications <span className="text-[#64748B] font-normal">(Optional)</span>
            </label>
            <textarea
              id="enquiry-specifications"
              name="specifications"
              rows={4}
              placeholder="Specify target grade, VA%, MFI, GSM, RAL/Pantone shade, packaging format, or documentation requirements..."
              value={formData.specifications}
              onChange={handleChange}
              className="input-industrial resize-y"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#64748B]">
            Submitting prepares your enquiry directly for email or WhatsApp dispatch.
          </p>
          <button
            type="submit"
            className="bg-[#0B1E35] hover:bg-[#172C45] text-[#F2C39E] font-headline font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-lg transition-all duration-150 shadow-sm hover:shadow-md active:scale-[0.98] inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              send
            </span>
            <span>Prepare Quote Enquiry</span>
          </button>
        </div>
      </form>
    </div>
  );
};
