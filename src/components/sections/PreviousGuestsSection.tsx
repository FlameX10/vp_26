import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Guest {
  id: number;
  name: string;
  title: string;
  image: string;
  tagline: string;
}

const PREVIOUS_GUESTS: Guest[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    title: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    tagline: 'Startup Visionary',
  },
  {
    id: 2,
    name: 'Priya Verma',
    title: 'Marketing Leader',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
    tagline: 'Brand Strategist',
  },
  {
    id: 3,
    name: 'Arjun Singh',
    title: 'Tech Entrepreneur',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    tagline: 'Innovation Pioneer',
  },
  {
    id: 4,
    name: 'Anjali Gupta',
    title: 'Business Mentor',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    tagline: 'Growth Catalyst',
  },
  {
    id: 5,
    name: 'Vikram Patel',
    title: 'Investment Advisor',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    tagline: 'Finance Expert',
  },
  {
    id: 6,
    name: 'Neha Kapoor',
    title: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop',
    tagline: 'Tech Innovator',
  },
];

interface PreviousGuestsSectionProps {
  onViewAll: () => void;
}

export const PreviousGuestsSection: React.FC<PreviousGuestsSectionProps> = ({ onViewAll }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const itemsPerView = 4;
  const maxIndex = Math.ceil(PREVIOUS_GUESTS.length - itemsPerView);

  useEffect(() => {
    const startAutoScroll = () => {
      autoScrollRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      }, 5000);
    };

    startAutoScroll();

    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };
  }, [maxIndex]);

  const handlePrev = () => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleMouseEnter = () => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
  };

  const handleMouseLeave = () => {
    autoScrollRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
  };

  const displayedGuests = PREVIOUS_GUESTS.slice(
    currentIndex,
    currentIndex + itemsPerView
  );

  return (
    <section className="relative py-24 bg-void z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-header text-4xl md:text-5xl text-gold-200 mb-2 tracking-widest">
            Previous Guests
          </h2>
          <p className="text-gold-100/50 text-xs md:text-sm tracking-[0.3em] uppercase">
            Visionaries Who Shaped Our Journey
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative mx-auto max-w-6xl"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Carousel */}
          <div className="relative overflow-hidden">
            <div className="flex gap-4 md:gap-6">
              {displayedGuests.map((guest, idx) => (
                <div
                  key={`${guest.id}-${currentIndex}-${idx}`}
                  className="flex-1 min-w-0 group cursor-pointer transition-all duration-500 ease-out"
                >
                  {/* Guest Card */}
                  <div className="bg-black/40 backdrop-blur border border-gold-500/20 rounded-lg overflow-hidden hover:border-gold-500/60 transition-all duration-500 h-full flex flex-col">
                    {/* Image Container */}
                    <div className="relative overflow-hidden bg-gold-900/10 aspect-square">
                      <img
                        src={guest.image}
                        alt={guest.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Guest Info */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-header text-gold-300 text-sm md:text-base mb-1 tracking-widest line-clamp-2">
                          {guest.name}
                        </h3>
                        <p className="text-gray-400 text-xs mb-2 tracking-wide">
                          {guest.title}
                        </p>
                      </div>
                      <p className="text-gold-500/70 text-xs italic tracking-wide">
                        {guest.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 z-20 group hover:scale-110 transition-transform"
              aria-label="Previous guests"
            >
              <div className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center bg-black/30 backdrop-blur group-hover:border-gold-400 group-hover:bg-gold-500/10 transition-all">
                <ChevronLeft className="w-5 h-5 text-gold-400" />
              </div>
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 z-20 group hover:scale-110 transition-transform"
              aria-label="Next guests"
            >
              <div className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center bg-black/30 backdrop-blur group-hover:border-gold-400 group-hover:bg-gold-500/10 transition-all">
                <ChevronRight className="w-5 h-5 text-gold-400" />
              </div>
            </button>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'w-8 bg-gold-500'
                    : 'w-2 bg-gold-500/30 hover:bg-gold-500/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={onViewAll}
            className="group relative px-8 py-3 overflow-hidden"
          >
            {/* Background gradient effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Border */}
            <div className="absolute inset-0 border border-gold-500/50 group-hover:border-gold-300 transition-colors duration-500" />

            {/* Text */}
            <span className="relative z-10 font-header text-gold-300 group-hover:text-black tracking-widest text-sm uppercase transition-colors duration-500 block px-4">
              View All Guests
            </span>

            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </div>
      </div>
    </section>
  );
};
