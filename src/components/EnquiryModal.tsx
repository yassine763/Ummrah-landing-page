import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { UMRAH_PACKAGES, UmrahPackage } from '../data/umrahData';
import { ImageWithFallback } from './ImageWithFallback';

interface EnquiryModalProps {
  isOpen: boolean;
  selectedPackage: UmrahPackage | null;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  selectedPackage,
  onClose,
}: EnquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travellerType, setTravellerType] = useState('Family');
  const [packageChoice, setPackageChoice] = useState('Economy Umrah');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setPackageChoice(selectedPackage.title);
    }
  }, [selectedPackage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid UK or personal email address.');
      return;
    }

    setFormError('');
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setFormError('');
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl max-h-[92dvh] overflow-y-auto bg-[#0C0D10] border border-white/15 rounded-2xl text-white my-auto scrollbar-none"
        onClick={(e) => e.stopPropagation()}
      >
        {selectedPackage && (
          <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b border-white/10">
            <ImageWithFallback
              src={selectedPackage.image}
              alt={selectedPackage.imageAlt}
              fallbackTitle={selectedPackage.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D10] via-black/45 to-black/30" />
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 flex items-center justify-center transition-colors duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-4 left-6 right-6">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#C8A45D]">
                UK Umrah Package Overview
              </p>
              <h2
                id="enquiry-modal-title"
                className="text-[24px] font-semibold tracking-[-0.02em] text-white"
              >
                {selectedPackage.title}
              </h2>
            </div>
          </div>
        )}

        <div className="p-4 sm:p-6 md:p-8">
          {!selectedPackage && (
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[12px] font-medium tracking-[0.04em] text-[#C8A45D] mb-1">
                  UK-Based Assistance
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="text-[24px] font-semibold tracking-[-0.02em] text-white"
                >
                  Enquire About Umrah Packages
                </h2>
                <p className="mt-1.5 text-[14px] text-white/75 leading-relaxed">
                  Share your travel preferences and our UK team will prepare
                  personalised guidance for your journey.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {selectedPackage && (
            <div className="mb-6 pb-6 border-b border-white/10 space-y-2.5">
              <p className="text-[14px] leading-relaxed text-white/85">
                {selectedPackage.overview}
              </p>
              <p className="text-[13px] text-white/65">
                Suitable for: <span className="text-white/90">{selectedPackage.audience}</span>
              </p>
            </div>
          )}

          {isSubmitted ? (
            <div className="py-4">
              <div className="w-11 h-11 rounded-full bg-[#C8A45D] text-[#070709] flex items-center justify-center mb-4">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-[18px] font-semibold text-white">
                Enquiry Received
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                JazakAllahu Khayran, {fullName}. Our UK-based Umrah team has
                received your enquiry for{' '}
                <span className="text-white font-medium">{packageChoice}</span>{' '}
                and will contact you at {email} to discuss your arrangements.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full bg-white text-[#070709] rounded-full py-3 text-[14px] font-medium hover:bg-neutral-200 transition-colors duration-150 cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[13px] font-medium text-white/90 mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Mahmood"
                    className="w-full bg-[#070709] border border-white/20 rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[13px] font-medium text-white/90 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.co.uk"
                    className="w-full bg-[#070709] border border-white/20 rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[13px] font-medium text-white/90 mb-1.5"
                  >
                    UK phone (optional)
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 7700 900000"
                    className="w-full bg-[#070709] border border-white/20 rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-package"
                    className="block text-[13px] font-medium text-white/90 mb-1.5"
                  >
                    Package interest
                  </label>
                  <select
                    id="enquiry-package"
                    value={packageChoice}
                    onChange={(e) => setPackageChoice(e.target.value)}
                    className="w-full bg-[#070709] border border-white/20 rounded-xl px-3.5 py-2.5 text-[14px] text-white focus:outline-none focus:border-white"
                  >
                    {UMRAH_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.title}>
                        {pkg.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-[13px] font-medium text-white/90 mb-2">
                  Travelling as
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Individual', 'Couple', 'Family', 'Group'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTravellerType(option)}
                      className={`py-2 px-3 rounded-lg text-[13px] font-medium border transition-colors duration-150 cursor-pointer ${
                        travellerType === option
                          ? 'bg-white text-[#070709] border-white'
                          : 'bg-[#070709] text-white/80 border-white/15 hover:border-white/40'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-[13px] font-medium text-white/90 mb-1.5"
                >
                  Questions or preferences (optional)
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred UK departure city, number of travellers, or accessibility needs"
                  className="w-full bg-[#070709] border border-white/20 rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white resize-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-[13px] text-[#E5B96B]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-between bg-white text-[#070709] pl-6 pr-2 py-2 rounded-full text-[14px] font-medium hover:bg-neutral-200 transition-colors duration-150 cursor-pointer"
              >
                <span>Submit Enquiry</span>
                <span className="w-8 h-8 rounded-full bg-[#C8A45D] text-[#070709] flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
