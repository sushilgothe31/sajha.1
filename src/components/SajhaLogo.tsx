import React from 'react';

interface SajhaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const SajhaLogo: React.FC<SajhaLogoProps> = ({ 
  size = 'md', 
  showSubtitle = true,
  className = '' 
}) => {
  const dimensions = {
    sm: { box: 'w-8 h-8', text: 'text-lg', badge: 'text-[9px]', sub: 'text-[10px]' },
    md: { box: 'w-10 h-10', text: 'text-xl', badge: 'text-[10px]', sub: 'text-xs' },
    lg: { box: 'w-12 h-12', text: 'text-2xl', badge: 'text-[11px]', sub: 'text-sm' },
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Emblem Seal mirroring provided image */}
      <div className={`relative ${dimensions.box} rounded-full bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-400 p-[2px] shadow-lg shadow-teal-500/20 group cursor-pointer transition-transform hover:scale-105 shrink-0`}>
        <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center relative overflow-hidden">
          
          {/* Subtle Radial Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 via-cyan-500/10 to-amber-500/15 opacity-80" />

          {/* SVG Emblem matching reference photo */}
          <svg 
            viewBox="0 0 100 100" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="w-full h-full relative z-10 p-1"
          >
            {/* Outer Circular Seal Border */}
            <circle cx="50" cy="50" r="45" stroke="url(#seal_ring)" strokeWidth="4" />

            {/* Inner Background Globe / Grid Lines */}
            <circle cx="50" cy="50" r="38" fill="url(#globe_bg)" opacity="0.15" />
            <ellipse cx="50" cy="50" rx="38" ry="18" stroke="#38bdf8" strokeWidth="0.8" opacity="0.25" />
            <ellipse cx="50" cy="50" rx="18" ry="38" stroke="#38bdf8" strokeWidth="0.8" opacity="0.25" />
            <line x1="12" y1="50" x2="88" y2="50" stroke="#38bdf8" strokeWidth="0.8" opacity="0.25" />

            {/* Orange Circuit Network Branches (Left Side) */}
            <path 
              d="M 28,68 C 22,58 24,42 36,32 M 36,32 C 40,28 32,22 28,26" 
              stroke="#f97316" 
              strokeWidth="2.8" 
              strokeLinecap="round" 
            />
            <path 
              d="M 32,46 C 24,40 28,30 38,24" 
              stroke="#f59e0b" 
              strokeWidth="2" 
              strokeLinecap="round" 
            />
            {/* Orange Terminal Nodes */}
            <circle cx="28" cy="68" r="3.5" fill="#f97316" />
            <circle cx="36" cy="32" r="3" fill="#fb923c" />
            <circle cx="38" cy="24" r="2.5" fill="#f59e0b" />

            {/* Teal / Cyan Circuit Network Branches (Right Side) */}
            <path 
              d="M 52,42 Q 62,38 68,30 M 68,30 Q 74,38 72,46 M 58,48 Q 66,54 70,62" 
              stroke="#06b6d4" 
              strokeWidth="2.8" 
              strokeLinecap="round" 
            />
            <path 
              d="M 50,30 Q 60,24 64,18" 
              stroke="#14b8a6" 
              strokeWidth="2" 
              strokeLinecap="round" 
            />
            {/* Teal Terminal Nodes */}
            <circle cx="68" cy="30" r="3.5" fill="#06b6d4" />
            <circle cx="72" cy="46" r="3" fill="#22d3ee" />
            <circle cx="70" cy="62" r="3.5" fill="#14b8a6" />
            <circle cx="64" cy="18" r="2.5" fill="#10b981" />

            {/* Center Growth Arrow with Inner Swirling Pathways */}
            {/* Main Arrow Base Curve */}
            <path 
              d="M 38,72 C 34,60 42,48 50,32 L 50,18" 
              stroke="url(#arrow_body)" 
              strokeWidth="7" 
              strokeLinecap="round" 
            />
            {/* Arrow Head */}
            <path 
              d="M 50,14 L 38,28 L 45,28 L 45,36 L 55,36 L 55,28 L 62,28 Z" 
              fill="url(#arrow_head)" 
            />
            {/* Inner Flow Lines inside Arrow */}
            <path 
              d="M 42,66 C 40,56 46,46 50,30" 
              stroke="#ffffff" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              opacity="0.9"
            />
            <path 
              d="M 46,68 C 44,60 48,50 51,36" 
              stroke="#38bdf8" 
              strokeWidth="1.2" 
              strokeLinecap="round" 
            />

            {/* SVG Gradients */}
            <defs>
              <linearGradient id="seal_ring" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0891b2" />
                <stop offset="0.5" stopColor="#0d9488" />
                <stop offset="1" stopColor="#f59e0b" />
              </linearGradient>

              <radialGradient id="globe_bg" cx="50" cy="50" r="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#06b6d4" />
                <stop offset="1" stopColor="#0284c7" />
              </radialGradient>

              <linearGradient id="arrow_body" x1="38" y1="72" x2="50" y2="18" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0369a1" />
                <stop offset="0.6" stopColor="#0284c7" />
                <stop offset="1" stopColor="#0f766e" />
              </linearGradient>

              <linearGradient id="arrow_head" x1="38" y1="28" x2="62" y2="14" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0284c7" />
                <stop offset="0.5" stopColor="#0d9488" />
                <stop offset="1" stopColor="#10b981" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Name & Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2">
          <span className={`font-black tracking-tight text-white font-sans ${dimensions.text}`}>
            Sajha
          </span>
          <span className="font-serif text-emerald-400 font-bold text-sm tracking-wide">
            (साझा)
          </span>
          <span className={`font-semibold bg-gradient-to-r from-teal-500/20 via-emerald-500/20 to-amber-500/20 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider ${dimensions.badge}`}>
            Nepal Solana Civic
          </span>
        </div>
        {showSubtitle && (
          <p className={`text-slate-400 font-normal leading-tight hidden sm:block ${dimensions.sub}`}>
            Verifiable Local Civic Budgeting & Proof-of-Delivery
          </p>
        )}
      </div>
    </div>
  );
};
