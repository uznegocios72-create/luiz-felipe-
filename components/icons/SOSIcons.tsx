
import React from 'react';

const iconProps = {
  className: "w-8 h-8 text-brand-primary flex-shrink-0",
  strokeWidth: 1.5,
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};

export const BreathingIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l-4-4h8l-4 4zM12 5l4 4H8l4-4z" />
        <path d="M4 12H2m20 0h-2M7 7l-2-2m14 0l-2 2m-10 10l-2 2m14 0l-2-2" />
    </svg>
);

export const RelaxationIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a9 9 0 010 18 9 9 0 010-18z" />
        <path d="M8 12h8" />
    </svg>
);

export const FocusIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
);
