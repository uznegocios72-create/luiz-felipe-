
import React from 'react';

const iconProps = {
  className: "w-10 h-10 text-brand-primary flex-shrink-0",
  strokeWidth: 1.5,
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};

export const AnchorIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a5 5 0 015 5c0 3.87-2.5 8-5 11-2.5-3-5-7.13-5-11a5 5 0 015-5z" />
        <path d="M12 22v-3" />
        <path d="M7 19h10" />
    </svg>
);

export const RhythmIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h2.5l2-8 3 16 3-16 2 8H21" />
    </svg>
);

export const PressureIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
    </svg>
);

export const DecompressionIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 8h18M3 16h18" />
        <path d="M19 19l3-3-3-3M5 5L2 8l3 3" />
    </svg>
);

export const PresenceIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
    </svg>
);
