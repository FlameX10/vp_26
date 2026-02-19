import React from 'react';
import { X } from 'lucide-react';

interface Guest {
  id: number;
  name: string;
  title: string;
  image: string;
  tagline: string;
  bio?: string;
}

const ALL_GUESTS: Guest[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    title: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    tagline: 'Startup Visionary',
    bio: 'Serial entrepreneur with 15+ years of experience building digital products.',
  },
  {
    id: 2,
    name: 'Priya Verma',
    title: 'Marketing Leader',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    tagline: 'Brand Strategist',
    bio: 'Expert in building global brands and scaling businesses exponentially.',
  },
  {
    id: 3,
    name: 'Arjun Singh',
    title: 'Tech Entrepreneur',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    tagline: 'Innovation Pioneer',
    bio: 'Tech visionary focusing on AI and automation for startups.',
  },
  {
    id: 4,
    name: 'Anjali Gupta',
    title: 'Business Mentor',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    tagline: 'Growth Catalyst',
    bio: 'Mentored 100+ startups to achieve unicorn status and beyond.',
  },
  {
    id: 5,
    name: 'Vikram Patel',
    title: 'Investment Advisor',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    tagline: 'Finance Expert',
    bio: 'Venture capitalist with expertise in early-stage funding.',
  },
  {
    id: 6,
    name: 'Neha Kapoor',
    title: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
    tagline: 'Tech Innovator',
    bio: 'Product leader who built million-user platforms from scratch.',
  },
  {
    id: 7,
    name: 'Sameer Kumar',
    title: 'Strategy Consultant',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    tagline: 'Business Architect',
    bio: 'Helped transform 50+ companies with strategic innovations.',
  },
  {
    id: 8,
    name: 'Divya Nair',
    title: 'Design Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    tagline: 'Creative Visionary',
    bio: 'Award-winning designer creating user experiences for millions.',
  },
];

interface AllGuestsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AllGuestsModal: React.FC<AllGuestsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] overflow-y-auto"
      style={{
        background: 'rgba(0,0,0,0.95)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="relative mb-12">
            <button
              onClick={onClose}
              className="absolute -top-8 right-0 group p-2 hover:scale-110 transition-transform"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-gold-400 group-hover:text-gold-300" />
            </button>

            <div className="text-center">
              <h2 className="font-header text-4xl md:text-5xl text-gold-200 mb-2 tracking-widest">
                All Guest Speakers
              </h2>
              <p className="text-gold-100/50 text-xs md:text-sm tracking-[0.3em] uppercase">
                Explore All Our Visionary Guests
              </p>
            </div>
          </div>

          {/* Guests Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ALL_GUESTS.map((guest) => (
              <div
                key={guest.id}
                className="group cursor-pointer reveal-on-scroll"
              >
                <div className="bg-black/40 backdrop-blur border border-gold-500/20 rounded-lg overflow-hidden hover:border-gold-500/60 transition-all duration-500 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative overflow-hidden bg-gold-900/10 aspect-square">
                    <img
                      src={guest.image}
                      alt={guest.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-header text-gold-300 text-sm md:text-base mb-1 tracking-widest line-clamp-2">
                        {guest.name}
                      </h3>
                      <p className="text-gray-400 text-xs mb-2 tracking-wide">
                        {guest.title}
                      </p>
                      {guest.bio && (
                        <p className="text-gray-500 text-xs mb-3 line-clamp-2 hidden group-hover:block transition-all">
                          {guest.bio}
                        </p>
                      )}
                    </div>
                    <p className="text-gold-500/70 text-xs italic tracking-wide">
                      {guest.tagline}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Close Button at Bottom */}
          <div className="flex justify-center mt-16 pb-8">
            <button
              onClick={onClose}
              className="group relative px-8 py-3 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-gold-500/50 group-hover:border-gold-300 transition-colors duration-500" />
              <span className="relative z-10 font-header text-gold-300 group-hover:text-black tracking-widest text-sm uppercase transition-colors duration-500 block px-4">
                Close
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
