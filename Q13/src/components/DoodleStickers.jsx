import React from 'react';

export function PottedPlantSticker({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 72"
      className={`sticker-cut ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 42h32l-4 22H20l-4-22Z"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect
        x="13"
        y="35"
        width="38"
        height="8"
        rx="2"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.5"
      />
      <path
        d="M32 35V14M32 25c-8 0-14-5-14-12 7 0 12 4 14 12Zm0-4c8 0 14-5 14-12-7 0-12 4-14 12Z"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24 49h16M25 55h14" stroke="#1E1E1E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CoffeeCupSticker({ className = '' }) {
  return (
    <svg
      viewBox="0 0 68 64"
      className={`sticker-cut ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 26h28v17c0 7-6 12-14 12s-14-5-14-12V26Z"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M43 30h6a6 6 0 0 1 0 12h-6"
        stroke="#1E1E1E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M23 18c0-4 3-5 3-9M31 18c0-4 3-5 3-9M38 18c0-4 3-5 3-9"
        stroke="#1E1E1E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M29 44.5s-5-3.2-5-6.2a2.8 2.8 0 0 1 5-1.7 2.8 2.8 0 0 1 5 1.7c0 3-5 6.2-5 6.2Z"
        stroke="#1E1E1E"
        strokeWidth="1.8"
        fill="#FCE073"
      />
    </svg>
  );
}

export function HeartSticker({ className = '' }) {
  return (
    <svg
      viewBox="0 0 56 52"
      className={`sticker-cut ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M28 46S7 33.4 7 18.8C7 12.2 12.2 7 18.6 7c3.8 0 7.2 1.8 9.4 4.8C30.2 8.8 33.6 7 37.4 7 43.8 7 49 12.2 49 18.8 49 33.4 28 46 28 46Z"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M28 38S13 28.8 13 19c0-3.6 2.8-6.4 6.2-6.4 2.7 0 5.1 1.5 6.8 3.9 1.7-2.4 4.1-3.9 6.8-3.9 3.4 0 6.2 2.8 6.2 6.4 0 9.8-15 19-15 19Z"
        stroke="#1E1E1E"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function GlobeSticker({ className = '' }) {
  return (
    <svg
      viewBox="0 0 56 56"
      className={`sticker-cut ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="21" fill="#FFFFFF" stroke="#1E1E1E" strokeWidth="2.4" />
      <ellipse cx="28" cy="28" rx="9" ry="21" stroke="#1E1E1E" strokeWidth="1.8" />
      <path d="M8 22h40M8 34h40" stroke="#1E1E1E" strokeWidth="1.8" />
    </svg>
  );
}

export function MicSparkleSticker({ className = '' }) {
  return (
    <svg
      viewBox="0 0 72 48"
      className={`sticker-cut ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="8"
        y="12"
        width="56"
        height="24"
        rx="12"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.4"
      />
      <rect x="20" y="18" width="10" height="12" rx="5" fill="#DFC5FE" stroke="#1E1E1E" strokeWidth="1.8" />
      <path d="M17 24a8 8 0 0 0 16 0M25 32v3" stroke="#1E1E1E" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M41 21h13M41 27h9" stroke="#1E1E1E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeroCharacterDoodle({ className = '' }) {
  return (
    <svg
      viewBox="0 0 110 155"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Head & hair */}
      <circle cx="56" cy="24" r="11" fill="#FCE073" stroke="#1E1E1E" strokeWidth="2.3" />
      <path
        d="M46 21c2-9 18-10 21 0 2 5 4 12 1 16-3-3-5-6-6-10-4 2-10 2-16-1v-5Z"
        fill="#1E1E1E"
      />
      {/* Glasses / smile */}
      <path d="M51 24h2M58 24h2M53 29c2 1.5 5 1.5 6 0" stroke="#1E1E1E" strokeWidth="1.6" strokeLinecap="round" />
      {/* Jacket & laptop/notebook */}
      <path
        d="M41 44c3-6 10-8 15-8s12 2 14 9l5 32H37l4-33Z"
        fill="#FCE073"
        stroke="#1E1E1E"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Backpack strap & small coffee/notebook */}
      <path d="M48 37l-4 35M62 37l3 24" stroke="#1E1E1E" strokeWidth="2" strokeLinecap="round" />
      <rect
        x="24"
        y="56"
        width="18"
        height="14"
        rx="2"
        transform="rotate(-12 24 56)"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2"
      />
      {/* Trousers / walking legs */}
      <path
        d="M42 77l-7 48h13l6-30 9 30h13l-8-48H42Z"
        fill="#1E1E1E"
        stroke="#1E1E1E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Sneakers */}
      <path
        d="M34 125h14l2 8H30c0-4 2-7 4-8ZM63 125h14l3 8H61v-8h2Z"
        fill="#FFFFFF"
        stroke="#1E1E1E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PolaroidEditorialAvatar() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#23272D] via-[#2F353D] to-[#1D2025] flex flex-col items-center justify-center overflow-hidden select-none">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />
      {/* Editorial portrait illustration */}
      <svg viewBox="0 0 120 130" className="w-28 h-28 relative z-10" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="46" fill="#EDEAE2" fillOpacity="0.1" stroke="#FCE073" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Shoulders */}
        <path d="M26 118c4-22 18-32 34-32s30 10 34 32" fill="#DFC5FE" stroke="#1E1E1E" strokeWidth="2.2" />
        {/* Neck & Face */}
        <rect x="53" y="69" width="14" height="18" rx="6" fill="#F6D5BE" stroke="#1E1E1E" strokeWidth="2" />
        {/* Hair back */}
        <path d="M36 53c0-18 11-28 24-28s24 10 24 28v25c-4-4-7-6-10-8V52H46v18c-3 2-6 4-10 8V53Z" fill="#1E1E1E" />
        {/* Face */}
        <circle cx="60" cy="54" r="18" fill="#F6D5BE" stroke="#1E1E1E" strokeWidth="2.2" />
        {/* Hair fringe */}
        <path d="M42 49c4-11 16-14 28-10 6 2 9 7 9 11-7-5-16-6-24-4-5 1-9 3-13 3Z" fill="#1E1E1E" />
        {/* Eyes & smile */}
        <circle cx="53.5" cy="54" r="1.8" fill="#1E1E1E" />
        <circle cx="66.5" cy="54" r="1.8" fill="#1E1E1E" />
        <path d="M55 62c3 2.5 7 2.5 10 0" stroke="#1E1E1E" strokeWidth="2" strokeLinecap="round" />
        {/* Small laptop badge */}
        <rect x="44" y="96" width="32" height="20" rx="3" fill="#FCE073" stroke="#1E1E1E" strokeWidth="2" />
        <circle cx="60" cy="106" r="2.2" fill="#1E1E1E" />
      </svg>
      <span className="relative z-10 mt-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 font-mono text-[9px] tracking-wider uppercase text-[#FCE073]">
        Mathura • BCA &apos;26
      </span>
    </div>
  );
}
