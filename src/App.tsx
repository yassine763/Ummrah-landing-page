/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Compass,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { Navbar, SectionId } from './components/Navbar';
import { ImageWithFallback } from './components/ImageWithFallback';
import { EnquiryModal } from './components/EnquiryModal';
import { UmrahCardDeck } from './components/UmrahCardDeck';
import { FlightSequence } from './components/FlightSequence';
import {
  ABOUT_IMAGE,
  AGENCY_BENEFITS,
  UMRAH_PACKAGES,
  UmrahPackage,
} from './data/umrahData';

const BENEFIT_ICONS = {
  shield: ShieldCheck,
  building: Building2,
  support: HeartHandshake,
  compass: Compass,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<UmrahPackage | null>(
    null
  );

  useEffect(() => {
    const sectionIds: SectionId[] = ['hero', 'about', 'packages', 'why-us', 'cta'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: SectionId) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenGeneralEnquiry = () => {
    setSelectedPackage(null);
    setIsEnquiryOpen(true);
  };

  const handleViewPackageDetails = (pkg: UmrahPackage) => {
    setSelectedPackage(pkg);
    setIsEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-transparent text-white selection:bg-white selection:text-[#070709]">
        <FlightSequence />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-[#070709]/20"
        />
        <div className="relative z-10">
        {/* SECTION 01 – HERO */}
        <section
          id="hero"
          className="relative flex min-h-[100svh] w-full flex-col justify-between bg-[#070709]/55 px-4 py-4 sm:px-8 sm:py-6 lg:px-14 lg:py-8"
        >
            {/* Top Navigation Bar */}
            <Navbar
              activeSection={activeSection}
              onNavigate={handleNavigate}
              onOpenEnquiry={handleOpenGeneralEnquiry}
              isMenuOpen={isMenuOpen}
              onToggleMenu={setIsMenuOpen}
            />

            {/* Centered Hero Content – strictly contained and mathematically centered within the airplane window aperture */}
            <div className="relative z-10 mx-auto my-auto flex w-full max-w-[270px] xs:max-w-[290px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[480px] xl:max-w-[540px] flex-col items-center text-center py-2 sm:py-4 lg:translate-y-14 xl:translate-y-16">
              <h1 className="w-full text-balance text-[20px] xs:text-[23px] sm:text-[28px] md:text-[32px] lg:text-[38px] xl:text-[44px] font-medium leading-[1.14] tracking-[-0.025em] text-white">
                Your Sacred Journey{' '}
                <span className="font-['Playfair_Display',serif] italic font-normal block sm:inline">
                  Begins With Us.
                </span>
              </h1>

              <p className="mt-2.5 sm:mt-4 max-w-[250px] xs:max-w-[270px] sm:max-w-[320px] md:max-w-[400px] lg:max-w-[440px] xl:max-w-[480px] text-[11.5px] xs:text-[12.5px] sm:text-[14px] lg:text-[15px] xl:text-[16px] font-normal leading-[1.55] text-white/90">
                Experience a peaceful and meaningful Umrah journey with carefully
                planned packages, comfortable accommodation, and dedicated support
                every step of the way.
              </p>

              <div className="mt-5 sm:mt-6 lg:mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 w-full">
                <button
                  type="button"
                  onClick={() => handleNavigate('packages')}
                  className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 bg-white text-[#070709] pl-4 sm:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full text-[12.5px] sm:text-[14px] font-medium hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span>Explore Umrah Packages</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#C8A45D] text-[#070709] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.25]" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenGeneralEnquiry}
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-white/[0.1] backdrop-blur-xl border border-white/25 hover:bg-white/20 text-white px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full text-[12.5px] sm:text-[14px] font-medium leading-none transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Speak to Our Team
                </button>
              </div>
            </div>

            {/* Bottom Frosted Glass Anchors – Desktop view positioned outside the window */}
            <div className="relative z-10 mx-auto hidden lg:flex w-full max-w-none justify-between px-6 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-2">
              <article className="w-[280px] xl:w-[320px] rounded-2xl border border-white/20 bg-white/[0.08] p-5 backdrop-blur-xl">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                  <ShieldCheck
                    className="w-4 h-4 text-[#070709] stroke-[2.2]"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mb-1.5 text-[16px] font-medium tracking-[-0.015em] text-white">
                  Trusted UK Guidance
                </h2>
                <p className="text-[13px] font-normal leading-[1.5] text-white/85">
                  Personalised support from our UK-based team from your very first
                  enquiry until you return home safely.
                </p>
              </article>

              <article className="w-[280px] xl:w-[320px] rounded-2xl border border-white/20 bg-white/[0.08] p-5 backdrop-blur-xl">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                  <Compass
                    className="w-4 h-4 text-[#070709] stroke-[2.2]"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mb-1.5 text-[16px] font-medium tracking-[-0.015em] text-white">
                  Makkah &amp; Madinah
                </h2>
                <p className="text-[13px] font-normal leading-[1.5] text-white/85">
                  Thoughtfully organised packages and comfortable accommodation
                  tailored for individuals, couples, and families.
                </p>
              </article>
            </div>

            {/* Mobile / Tablet scroll prompt so window stays clean */}
            <div className="lg:hidden relative z-10 flex flex-col items-center pb-2 text-white/40 text-[11px] tracking-wider uppercase pointer-events-none">
              <span>Scroll down</span>
            </div>
        </section>

        {/* Mobile / Tablet Trust Anchors – displayed right below the hero window fold */}
        <div className="lg:hidden w-full bg-[#070709]/75 px-4 py-6 border-t border-b border-white/10 relative z-10">
          <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
            <article className="w-full sm:w-1/2 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl">
              <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                <ShieldCheck
                  className="w-4 h-4 text-[#070709] stroke-[2.2]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mb-1 text-[15px] font-medium tracking-tight text-white">
                Trusted UK Guidance
              </h2>
              <p className="text-[12px] leading-relaxed text-white/80">
                Personalised support from our UK-based team from your very first
                enquiry until you return home safely.
              </p>
            </article>

            <article className="w-full sm:w-1/2 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl">
              <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                <Compass
                  className="w-4 h-4 text-[#070709] stroke-[2.2]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mb-1 text-[15px] font-medium tracking-tight text-white">
                Makkah &amp; Madinah
              </h2>
              <p className="text-[12px] leading-relaxed text-white/80">
                Thoughtfully organised packages and comfortable accommodation
                tailored for individuals, couples, and families.
              </p>
            </article>
          </div>
        </div>

        {/* SECTION 02 – ABOUT US */}
        <section
          id="about"
          className="w-full bg-[#070709]/55 text-white px-4 sm:px-8 lg:px-14 py-16 sm:py-24 lg:py-32 border-t border-white/10"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center"
          >
            {/* Left Image Frame */}
            <div className="lg:col-span-6 w-full">
              <div className="h-[260px] sm:h-[380px] lg:h-[460px] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0C0D10]">
                <ImageWithFallback
                  src={ABOUT_IMAGE}
                  alt="Morning light across the shaded marble courtyard of Masjid al-Nabawi in Madinah"
                  fallbackTitle="Masjid al-Nabawi, Madinah"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#C8A45D] mb-3">
                About Us · United Kingdom
              </p>

              <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.15] text-white text-balance mb-5 sm:mb-6">
                More Than a Journey.{' '}
                <span className="font-['Playfair_Display',serif] italic font-normal">
                  A Spiritual Experience.
                </span>
              </h2>

              <div className="space-y-3.5 sm:space-y-4 text-[14px] sm:text-[16px] leading-[1.68] text-white/80">
                <p>
                  We believe that performing Umrah is one of life&apos;s most
                  meaningful journeys. That&apos;s why we&apos;re dedicated to
                  making your experience as smooth, comfortable, and spiritually
                  rewarding as possible.
                </p>
                <p>
                  Based in the UK, our team focuses on providing thoughtfully
                  organised Umrah packages, personalised assistance, and reliable
                  guidance from your first enquiry until you return home.
                </p>
                <p className="text-white font-medium">
                  Your journey deserves more than just a booking. It deserves
                  care, attention, and dedication.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 03 – UMRAH PACKAGES */}
        <section
          id="packages"
          className="w-full bg-[#0A0B0E]/55 text-white px-4 sm:px-8 lg:px-14 py-16 sm:py-24 lg:py-32 border-t border-white/10 overflow-hidden"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto text-center mb-10 sm:mb-16 px-2"
            >
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#C8A45D] mb-2 sm:mb-3">
                Umrah Packages
              </p>
              <h2 className="text-[28px] sm:text-[38px] lg:text-[46px] font-medium tracking-[-0.025em] leading-[1.12] text-white text-balance">
                Find the Right{' '}
                <span className="font-['Playfair_Display',serif] italic font-normal">
                  Journey for You.
                </span>
              </h2>
              <p className="mt-3 sm:mt-4 text-[14px] sm:text-[16px] leading-[1.6] text-white/75">
                Whether you&apos;re travelling alone, with family, or as part of
                a group, we have packages designed to suit your needs and
                budget.
              </p>
            </motion.div>

            <UmrahCardDeck
              packages={UMRAH_PACKAGES}
              onSelectPackage={handleViewPackageDetails}
            />
          </div>
        </section>

        {/* SECTION 04 – WHY CHOOSE US */}
        <section
          id="why-us"
          className="w-full bg-[#070709]/55 text-white px-4 sm:px-8 lg:px-14 py-16 sm:py-24 lg:py-32 border-t border-white/10"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14"
            >
              <div className="lg:col-span-7">
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#C8A45D] mb-2 sm:mb-3">
                  Why Choose Us
                </p>
                <h2 className="text-[28px] sm:text-[38px] lg:text-[46px] font-medium tracking-[-0.025em] leading-[1.12] text-white text-balance">
                  Your Trust.{' '}
                  <span className="font-['Playfair_Display',serif] italic font-normal">
                    Our Responsibility.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] sm:text-[16px] leading-[1.6] text-white/75">
                  We understand the importance of your journey. Every detail
                  matters, and we&apos;re here to make it easier.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {AGENCY_BENEFITS.map((benefit, index) => {
                const IconComponent = BENEFIT_ICONS[benefit.iconName];
                return (
                  <motion.article
                    key={benefit.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="bg-[#0D0E12] border border-white/12 rounded-2xl p-5 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-white text-[#070709] flex items-center justify-center mb-5 sm:mb-6">
                        <IconComponent
                          className="w-5 h-5 stroke-[2]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-[17px] sm:text-[18px] font-medium tracking-[-0.015em] text-white mb-2 sm:mb-2.5">
                        {benefit.title}
                      </h3>
                      <p className="text-[13px] sm:text-[14px] leading-[1.6] text-white/75">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 05 – FINAL CALL TO ACTION */}
        <section
          id="cta"
          className="relative w-full bg-[#0A0B0E]/55 py-20 sm:py-28 lg:py-36 px-4 sm:px-8 lg:px-14 overflow-hidden border-t border-white/10"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
          >
            <h2 className="text-[32px] sm:text-[44px] lg:text-[54px] font-medium tracking-[-0.025em] leading-[1.12] text-white text-balance">
              A Journey of a{' '}
              <span className="font-['Playfair_Display',serif] italic font-normal">
                Lifetime Awaits.
              </span>
            </h2>

            <p className="mt-4 sm:mt-5 text-[14px] sm:text-[16px] leading-[1.6] text-white/90 max-w-xl">
              Take the first step towards the holy cities. Let us help you plan
              your Umrah journey with confidence and peace of mind.
            </p>

            <button
              type="button"
              onClick={handleOpenGeneralEnquiry}
              className="mt-6 sm:mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-[#070709] pl-6 pr-2 py-2 rounded-full text-[14px] font-medium hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Enquire About Umrah Packages</span>
              <span className="w-8 h-8 rounded-full bg-[#C8A45D] text-[#070709] flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
              </span>
            </button>
          </motion.div>
        </section>

        {/* Quiet Footer */}
        <footer className="w-full bg-[#070709]/55 border-t border-white/10 px-4 sm:px-8 lg:px-14 py-8 sm:py-10">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[18px] font-bold tracking-[0.06em] text-white">
                AL-SAFA
              </span>
              <p className="text-[12px] sm:text-[13px] text-white/60">
                UK-Based Umrah Travel Services · Dedicated Guidance to Makkah
                &amp; Madinah
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[12px] sm:text-[13px] text-white/75">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('about');
                }}
                className="hover:text-white transition-colors"
              >
                About Us
              </a>
              <a
                href="#packages"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('packages');
                }}
                className="hover:text-white transition-colors"
              >
                Umrah Packages
              </a>
              <a
                href="#why-us"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('why-us');
                }}
                className="hover:text-white transition-colors"
              >
                Why Choose Us
              </a>
              <button
                type="button"
                onClick={handleOpenGeneralEnquiry}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Enquire
              </button>
            </div>
          </div>
        </footer>

        {/* Package Details & UK Enquiry Modal */}
        <EnquiryModal
          isOpen={isEnquiryOpen}
          selectedPackage={selectedPackage}
          onClose={() => setIsEnquiryOpen(false)}
        />
        </div>
      </div>
    </MotionConfig>
  );
}
