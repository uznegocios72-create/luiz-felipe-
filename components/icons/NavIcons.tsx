
import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  strokeWidth: 2,
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};

export const HomeIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export const DumbbellIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4L8 8M12 4l4 4M4 12l4 4M4 12l-2 2M20 12l-4 4M20 12l2 2M12 20l4-4M12 20l-4-4M8 16l-2 2M16 16l2 2" />
  </svg>
);


export const BrainIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0112 4.5v0A2.5 2.5 0 0114.5 2m-5 0A2.5 2.5 0 007 4.5v0A2.5 2.5 0 009.5 2M14.5 2A2.5 2.5 0 0117 4.5v0A2.5 2.5 0 0114.5 2m-9.5 7.5A2.5 2.5 0 017.5 12v0a2.5 2.5 0 01-2.5-2.5m14 0A2.5 2.5 0 0016.5 12v0a2.5 2.5 0 002.5-2.5M12 4.5a2.5 2.5 0 00-2.5 2.5v0a2.5 2.5 0 002.5 2.5m0-5A2.5 2.5 0 0114.5 7v0a2.5 2.5 0 01-2.5-2.5" />
    <path d="M5 12.5a2.5 2.5 0 002.5 2.5v0a2.5 2.5 0 002.5-2.5m9 0a2.5 2.5 0 01-2.5 2.5v0a2.5 2.5 0 01-2.5-2.5" />
    <path d="M9.5 15a2.5 2.5 0 012.5 2.5v0a2.5 2.5 0 01-2.5 2.5m0-5a2.5 2.5 0 002.5-2.5v0a2.5 2.5 0 00-2.5 2.5" />
    <path d="M12 17.5a2.5 2.5 0 002.5-2.5v0a2.5 2.5 0 00-2.5 2.5m2.5 2.5a2.5 2.5 0 01-2.5-2.5v0a2.5 2.5 0 012.5 2.5" />
    <path d="M2 9.5A2.5 2.5 0 014.5 12v0a2.5 2.5 0 01-2.5 2.5m15-5A2.5 2.5 0 0119.5 12v0a2.5 2.5 0 01-2.5 2.5" />
    <path d="M4.5 14.5A2.5 2.5 0 007 17v0a2.5 2.5 0 00-2.5-2.5m15 0a2.5 2.5 0 012.5 2.5v0a2.5 2.5 0 01-2.5-2.5" />
    <path d="M7 17a2.5 2.5 0 002.5 2.5v0A2.5 2.5 0 007 22m10-5a2.5 2.5 0 01-2.5 2.5v0a2.5 2.5 0 012.5-2.5" />
  </svg>
);

export const GiftIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="8" width="18" height="4" />
    <path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 010-5C9.5 3 12 5 12 5s2.5-2 4.5-2a2.5 2.5 0 010 5" />
  </svg>
);

export const ChartIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="M18.7 8a2.3 2.3 0 00-3.4 0l-4.6 4.6a2.3 2.3 0 01-3.4 0l-2.3-2.3" />
    <path d="M14 14h5v5" />
  </svg>
);
