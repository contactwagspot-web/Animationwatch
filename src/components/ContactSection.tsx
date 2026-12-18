import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { WATCH_COLLECTION } from '../data/watches';
import {
  generateInquiryReference,
  validateInquiryForm,
  type InquiryValidationErrors,
} from '../utils/validation';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  selectedModel: string;
  onExploreCollection: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedModel,
  onExploreCollection,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState(selectedModel || WATCH_COLLECTION[0].name);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedModel) {
      setModel(selectedModel);
      setSubmittedRef(null);
    }
  }, [selectedModel]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleFocusContactForm = () => {
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm({ name, email, model, message });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedRef(generateInquiryReference());
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-white/10 bg-[#0D0D10] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Call-To-Action Statement */}
          <div className="cta-reveal lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.26em] text-[#C8A464] uppercase">
              Private Concierge
            </p>
            <h2
              className="font-editorial mt-4 text-4xl font-normal tracking-[0.02em] text-[#F5F3EE] sm:text-5xl lg:text-6xl"
              style={{ lineHeight: 1.05, textWrap: 'balance' }}
            >
              DISCOVER YOUR TIMEPIECE.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#A8A49B] sm:text-lg">
              Experience the extraordinary craftsmanship of CHRONOS.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCollection}
                className="border border-[#C8A464] bg-[#C8A464] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#050505] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E4C98E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C98E]"
              >
                EXPLORE COLLECTION
              </button>

              <button
                type="button"
                onClick={handleFocusContactForm}
                className="border border-white/25 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F5F3EE] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#C8A464] hover:text-[#E4C98E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A464]"
              >
                CONTACT US
              </button>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#9E9B93] uppercase">Geneva Salon</p>
                <p className="mt-2 text-sm text-[#D8D4CC]">Rue du Rhône 42, 1204 Genève</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#9E9B93] uppercase">Concierge Desk</p>
                <p className="mt-2 text-sm text-[#D8D4CC]">concierge@chronos-horology.ch</p>
              </div>
            </div>
          </div>

          {/* Right Interactive Concierge Form */}
          <div
            id="contact-form"
            className="cta-reveal border border-white/10 bg-[#050505] p-7 sm:p-10 lg:col-span-6"
          >
            {submittedRef ? (
              <div className="flex flex-col items-start py-6">
                <div className="flex h-11 w-11 items-center justify-center border border-[#C8A464] text-[#E4C98E]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="font-mono-specs mt-6 text-xs tracking-[0.2em] text-[#C8A464] uppercase">
                  Reference {submittedRef}
                </p>
                <h3 className="font-editorial mt-2 text-3xl font-normal text-[#F5F3EE]">
                  Private Inquiry Received
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A49B]">
                  Thank you, {name}. A dedicated CHRONOS horology specialist will respond to{' '}
                  <span className="text-[#F5F3EE]">{email}</span> regarding the{' '}
                  <span className="text-[#E4C98E]">{model}</span> within one business day.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 border border-white/20 px-6 py-3 text-xs font-medium tracking-[0.18em] text-[#F5F3EE] uppercase transition-colors hover:border-[#C8A464] hover:text-[#E4C98E]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-editorial text-2xl font-normal text-[#F5F3EE]">
                    Request Private Consultation
                  </h3>
                  <p className="mt-1 text-xs text-[#9E9B93]">
                    Arrange a boutique viewing or reserve an allocation.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs tracking-[0.16em] text-[#A8A49B] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Julian Vance"
                    className="mt-2 w-full border border-white/15 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#66635C] focus:border-[#C8A464] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#E58A7B]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs tracking-[0.16em] text-[#A8A49B] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="julian@example.com"
                    className="mt-2 w-full border border-white/15 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#66635C] focus:border-[#C8A464] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#E58A7B]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-model"
                    className="block text-xs tracking-[0.16em] text-[#A8A49B] uppercase"
                  >
                    Timepiece of Interest
                  </label>
                  <select
                    id="inquiry-model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="mt-2 w-full border border-white/15 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#C8A464] focus:outline-none"
                  >
                    {WATCH_COLLECTION.map((w) => (
                      <option key={w.id} value={w.name}>
                        {w.name} — {w.price}
                      </option>
                    ))}
                    <option value="General Atelier Consultation">
                      General Atelier Consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs tracking-[0.16em] text-[#A8A49B] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Preferred viewing location or questions about caliber specifications..."
                    className="mt-2 w-full resize-none border border-white/15 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#66635C] focus:border-[#C8A464] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#E58A7B]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full border border-[#C8A464] bg-[#C8A464] py-3.5 text-xs font-semibold tracking-[0.2em] text-[#050505] uppercase transition-colors hover:bg-[#E4C98E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C98E]"
                >
                  Submit Private Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
