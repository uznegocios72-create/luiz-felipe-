
import React from 'react';

const iconProps = {
  className: "w-16 h-16 text-brand-primary",
  strokeWidth: 1.5,
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};

export const TargetIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

export const DumbbellIconOnboarding = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 18 L21 21" />
        <path d="M15 15 L18 18" />
        <path d="M9 9 L6 6" />
        <path d="M6 6 L3 3" />
        <path d="M15 6 L6 15" />
        <path d="M21 3L18 6" />
        <path d="M3 21L6 18" />
    </svg>
);

export const BrainIconOnboarding = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a4 4 0 0 0-4 4c0 1.48.81 2.77 2 3.46" />
    <path d="M12 2a4 4 0 0 1 4 4c0 1.48-.81 2.77-2 3.46" />
    <path d="M12 10v10" />
    <path d="M10 12c-2.5 0-4.5 2-4.5 4.5S7.5 21 10 21h4c2.5 0 4.5-2 4.5-4.5S16.5 12 14 12z" />
    <path d="M6 16.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
    <path d="M18 16.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z" />
  </svg>
);

export const ChartIconOnboarding = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="M9 14l4-4 4 4" />
    <path d="M12 10v10" />
    <path d="M6 14h12" />
  </svg>
);

export const RocketIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.5-3 1.5-4.5 0" />
    <path d="M18.5 2.5c1.5-1.5 3-1.5 4.5 0" />
    <path d="M13 18c-2 2-2 5-2 5s3-1 5-2" />
    <path d="M6 11c2-2 5-2 5-2s-1 3-2 5" />
    <path d="M11 6l9 9" />
  </svg>
);
