import React, { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import {
  BRAND_INFO,
  BUDGET_RANGES,
  EVENT_TYPES,
  SERVICES,
} from '../data/weddingData';
import { submitEnquiry } from '../services/api';
import type { EnquiryPayload } from '../types/wedding';
import { EditorialReveal } from './MotionPrimitives';

const INITIAL_FORM: EnquiryPayload = {
  fullName: '',
  phone: '',
  weddingDate: '',
  eventLocation: 'Lucknow, Uttar Pradesh',
  eventType: EVENT_TYPES[0],
  servicesRequired: [],
  estimatedBudget: BUDGET_RANGES[1],
  message: '',
};

export const EnquirySection: React.FC = () => {
  const [form, setForm] = useState<EnquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryPayload, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleService = (title: string) => {
    setForm((prev) => {
      const exists = prev.servicesRequired.includes(title);
      return {
        ...prev,
        servicesRequired: exists
          ? prev.servicesRequired.filter((s) => s !== title)
          : [...prev.servicesRequired, title],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryPayload, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please enter your venue or city location.';
    }
    if (!form.eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const { whatsappUrl } = await submitEnquiry(form);
      setSubmittedUrl(whatsappUrl);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="bg-[#EFE9DE] py-20 text-[#151515] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Brand Contact Details */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#C6A66B]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A28249]">
                  Begin Planning
                </span>
              </div>

              <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-[#151515] sm:text-5xl">
                Let’s Make Your Celebration{' '}
                <span className="italic font-normal text-[#A28249]">
                  Extraordinary.
                </span>
              </h2>

              <p className="mt-5 text-[15px] leading-relaxed text-[#5C564E]">
                Share your wedding dates, venue, and the experiences you have in
                mind. Submitting opens a formatted WhatsApp message directly
                with our planning desk—or call us immediately to check date
                availability.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-9 space-y-4">
                <a
                  href={`tel:${BRAND_INFO.whatsappRaw}`}
                  className="flex items-center gap-4 border border-[#C6A66B]/40 bg-[#FFFFFF] p-5 transition-colors hover:border-[#C6A66B]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#151515] text-[#C6A66B]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A28249]">
                      Direct Call
                    </span>
                    <span className="font-editorial text-2xl font-medium text-[#151515]">
                      {BRAND_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappRaw.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border border-[#C6A66B]/40 bg-[#FFFFFF] p-5 transition-colors hover:border-[#C6A66B]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C6A66B] text-[#151515]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A28249]">
                      WhatsApp Concierge
                    </span>
                    <span className="text-sm font-medium text-[#151515]">
                      Instant Chat · {BRAND_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 border border-[#D9CCB8] bg-[#F8F5EF] p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A66B]/50 text-[#A28249]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A28249]">
                      Based In
                    </span>
                    <span className="text-sm font-medium text-[#151515]">
                      {BRAND_INFO.location}
                    </span>
                  </div>
                </div>

                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#151515] hover:text-[#A28249]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#A28249]" />
                  <span>{BRAND_INFO.instagramHandle}</span>
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#C6A66B]/40 bg-[#FFFFFF] p-6 shadow-sm sm:p-10"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="e.g. Aditya Verma"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] placeholder:text-[#5C564E]/50 focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] placeholder:text-[#5C564E]/50 focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  {/* Wedding Date */}
                  <div>
                    <label
                      htmlFor="weddingDate"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                    >
                      Wedding / Event Date
                    </label>
                    <input
                      id="weddingDate"
                      name="weddingDate"
                      type="date"
                      value={form.weddingDate}
                      onChange={(e) =>
                        setForm({ ...form, weddingDate: e.target.value })
                      }
                      className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  {/* Event Location */}
                  <div>
                    <label
                      htmlFor="eventLocation"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                    >
                      Event Location / Venue *
                    </label>
                    <input
                      id="eventLocation"
                      name="eventLocation"
                      type="text"
                      required
                      placeholder="e.g. Gomti Nagar, Lucknow"
                      value={form.eventLocation}
                      onChange={(e) => {
                        setForm({ ...form, eventLocation: e.target.value });
                        if (errors.eventLocation)
                          setErrors({ ...errors, eventLocation: undefined });
                      }}
                      className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] placeholder:text-[#5C564E]/50 focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.eventLocation && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {errors.eventLocation}
                      </p>
                    )}
                  </div>

                  {/* Event Type */}
                  <div>
                    <label
                      htmlFor="eventType"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                    >
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={form.eventType}
                      onChange={(e) =>
                        setForm({ ...form, eventType: e.target.value })
                      }
                      className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Estimated Budget */}
                  <div>
                    <label
                      htmlFor="estimatedBudget"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="estimatedBudget"
                      name="estimatedBudget"
                      value={form.estimatedBudget}
                      onChange={(e) =>
                        setForm({ ...form, estimatedBudget: e.target.value })
                      }
                      className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Services Multi-Select Chips */}
                <div className="mt-6">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]">
                    Services Required (Select all that apply)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = form.servicesRequired.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service.title)}
                          className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-all ${
                            active
                              ? 'border-[#151515] bg-[#151515] text-[#F8F5EF]'
                              : 'border-[#D9CCB8] bg-[#F8F5EF]/60 text-[#5C564E] hover:border-[#C6A66B] hover:text-[#151515]'
                          }`}
                        >
                          {service.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Message */}
                <div className="mt-6">
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564E]"
                  >
                    Additional Message &amp; Vision
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your entry vision, palki preference, guest count, or venue..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="mt-2 w-full border border-[#D9CCB8] bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#151515] placeholder:text-[#5C564E]/50 focus:border-[#C6A66B] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                {/* Submit & Alternative Call CTA */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 bg-[#151515] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] transition-colors hover:bg-[#2A2824] disabled:opacity-60"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                    <span>
                      {isSubmitting
                        ? 'Preparing WhatsApp...'
                        : 'Send Enquiry via WhatsApp'}
                    </span>
                  </button>

                  <a
                    href={`tel:${BRAND_INFO.whatsappRaw}`}
                    className="inline-flex items-center justify-center gap-2 border border-[#151515]/30 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#151515] transition-colors hover:border-[#C6A66B] hover:text-[#A28249]"
                  >
                    <Phone className="h-4 w-4 text-[#A28249]" />
                    <span>Call Instead</span>
                  </a>
                </div>

                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-5 flex flex-col gap-2 border border-[#C6A66B]/50 bg-[#F8F5EF] p-4 text-xs text-[#151515] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A28249]" />
                      Your formatted enquiry is ready for WhatsApp.
                    </span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold uppercase tracking-[0.14em] text-[#A28249] underline underline-offset-4"
                    >
                      Open WhatsApp Again
                    </a>
                  </div>
                )}
              </form>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
