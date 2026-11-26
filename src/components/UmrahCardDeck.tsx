import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Gem,
  MapPin,
  Moon,
  Plane,
  Users,
} from 'lucide-react';
import { UmrahPackage } from '../data/umrahData';
import { ImageWithFallback } from './ImageWithFallback';

interface UmrahCardDeckProps {
  packages: UmrahPackage[];
  onSelectPackage: (pkg: UmrahPackage) => void;
}

export function UmrahCardDeck({
  packages,
  onSelectPackage,
}: UmrahCardDeckProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [spreadX, setSpreadX] = useState(255);
  const total = packages.length;

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const updateSpread = () => {
      const width = window.innerWidth;
      if (width < 380) {
        setSpreadX(40);
      } else if (width < 480) {
        setSpreadX(70);
      } else if (width < 640) {
        setSpreadX(100);
      } else if (width < 1024) {
        setSpreadX(185);
      } else {
        setSpreadX(255);
      }
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="w-full flex flex-col items-center overflow-hidden">
      {/* Fanned Card Stage */}
      <div
        className="relative w-full max-w-5xl h-[475px] sm:h-[505px] flex items-center justify-center touch-pan-y"
        role="region"
        aria-label="Umrah package cards"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {packages.map((pkg, index) => {
          const offset = getRelativeOffset(index);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isBack = Math.abs(offset) === 2;

          let translateX = 0;
          let scale = 1;
          let zIndex = 30;
          let opacity = 1;

          if (isLeft) {
            translateX = -spreadX;
            scale = 0.86;
            zIndex = 20;
            opacity = 0.88;
          } else if (isRight) {
            translateX = spreadX;
            scale = 0.86;
            zIndex = 20;
            opacity = 0.88;
          } else if (isBack) {
            translateX = 0;
            scale = 0.72;
            zIndex = 10;
            opacity = 0;
          }

          return (
            <motion.article
              key={pkg.id}
              initial={false}
              animate={{
                x: translateX,
                scale,
                opacity,
                zIndex,
              }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 26,
                mass: 0.9,
              }}
              onClick={() => {
                if (!isCenter) {
                  setActiveIndex(index);
                }
              }}
              style={{ zIndex }}
              className={`absolute w-[265px] sm:w-[315px] rounded-[24px] bg-white text-[#111318] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] select-none ${
                isCenter
                  ? 'cursor-default'
                  : 'cursor-pointer hover:brightness-95'
              }`}
            >
              {/* Top Photo with Smooth Curved Bottom Edge */}
              <div className="relative h-[175px] sm:h-[190px] w-full overflow-hidden bg-[#14161B] rounded-b-[50%_22px]">
                <ImageWithFallback
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fallbackTitle={pkg.title}
                  className="w-full h-full object-cover"
                />
                {!isCenter && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/20 transition-opacity duration-200"
                  />
                )}
              </div>

              {/* Card Body */}
              <div className="px-5 pt-4 pb-5 text-left">
                <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#0E1117] leading-tight">
                  {pkg.title}
                </h3>

                <div className="mt-1 flex items-center gap-1.5 text-[#374151]">
                  <MapPin
                    className="w-3.5 h-3.5 text-[#0E1117] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11.5px] font-medium truncate">
                    {pkg.location}
                  </span>
                </div>

                <p className="mt-3.5 text-[12px] font-semibold text-[#0E1117]">
                  Description
                </p>
                <p className="mt-1 text-[11.5px] leading-[1.48] text-[#4B5563] line-clamp-3 min-h-[51px]">
                  {pkg.shortDescription}
                </p>

                {/* 3-Column Package Summary */}
                <div className="mt-3.5 pt-3 border-t border-neutral-200/80 grid grid-cols-3 gap-2">
                  <div>
                    <span className="block text-[10px] font-medium text-[#6B7280]">
                      Package
                    </span>
                    <span className="block text-[12px] font-semibold text-[#0284C7] mt-0.5">
                      {pkg.tierLabel}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-medium text-[#6B7280]">
                      Holy Cities
                    </span>
                    <span className="block text-[12px] font-semibold text-[#0284C7] mt-0.5">
                      {pkg.citiesLabel}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-medium text-[#6B7280]">
                      Support
                    </span>
                    <span className="block text-[12px] font-semibold text-[#0284C7] mt-0.5">
                      {pkg.supportLabel}
                    </span>
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="mt-4 pt-2 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-medium text-[#6B7280] truncate">
                      {pkg.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPackage(pkg);
                      }}
                      className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] leading-none text-[#0E1117] hover:text-[#0284C7] tabular-nums transition-colors duration-150 cursor-pointer whitespace-nowrap mt-0.5"
                    >
                      {pkg.priceHeadline}
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={`View details for ${pkg.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage(pkg);
                    }}
                    className="w-10 h-10 rounded-full bg-[#111318] text-white hover:bg-[#0284C7] flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
                  >
                    <Plane className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Smooth Spotlight Dock Package Selector */}
      <div className="mt-4 sm:mt-6 flex items-center justify-center px-2 w-full max-w-full">
        <div className="inline-flex max-w-full items-center bg-white/[0.08] backdrop-blur-xl border border-white/15 rounded-full px-1.5 sm:px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.65)] overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Umrah package"
            className="w-8 sm:w-10 md:w-11 h-12 sm:h-14 flex items-center justify-center text-white/60 hover:text-white transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-l-full"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="w-px h-5 sm:h-6 bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

          <div className="flex items-center">
            {packages.map((pkg, idx) => {
              const isActive = idx === activeIndex;
              const TabIcon =
                pkg.id === 'economy'
                  ? Compass
                  : pkg.id === 'premium'
                  ? Gem
                  : pkg.id === 'family'
                  ? Users
                  : Moon;

              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="group relative h-12 sm:h-14 px-2.5 sm:px-4 md:px-5 flex flex-col items-center justify-center gap-0.5 sm:gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]/70 shrink-0"
                >
                  {isActive && (
                    <>
                      {/* Top Glowing Indicator Bar */}
                      <motion.span
                        layoutId="dock-active-bar"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute top-0 inset-x-0 mx-auto w-7 sm:w-11 h-[3px] rounded-b-full bg-[#C8A45D] shadow-[0_0_12px_rgba(200,164,93,0.9)]"
                      />
                      {/* Soft Spotlight Beam */}
                      <motion.span
                        layoutId="dock-active-beam"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        style={{
                          clipPath: 'polygon(24% 0%, 76% 0%, 100% 100%, 0% 100%)',
                          background:
                            'linear-gradient(180deg, rgba(200,164,93,0.28) 0%, rgba(200,164,93,0.08) 65%, rgba(200,164,93,0) 100%)',
                        }}
                        className="pointer-events-none absolute top-[2px] bottom-0 inset-x-0 mx-auto w-12 sm:w-20"
                      />
                    </>
                  )}

                  <TabIcon
                    className={`relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors duration-200 ${
                      isActive
                        ? 'text-[#C8A45D]'
                        : 'text-white/50 group-hover:text-white/90'
                    }`}
                    strokeWidth={isActive ? 2.1 : 1.75}
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 text-[10px] sm:text-[12px] font-medium leading-none whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? 'text-[#E5C687]'
                        : 'text-white/55 group-hover:text-white/90'
                    }`}
                  >
                    {pkg.title.replace(' Umrah', '')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="w-px h-5 sm:h-6 bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Umrah package"
            className="w-8 sm:w-10 md:w-11 h-12 sm:h-14 flex items-center justify-center text-white/60 hover:text-white transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-r-full"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
