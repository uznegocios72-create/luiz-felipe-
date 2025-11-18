
import React from 'react';

const iconProps = {
  className: "w-10 h-10 mb-3 text-brand-primary",
  strokeWidth: 1.5,
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};

export const ClockIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const HandRaisedIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 18h-4.5a4.5 4.5 0 0 1-4.5-4.5v-3.375M18 18h-6" />
    <path d="M12 8.25V6.75a2.25 2.25 0 0 1 2.25-2.25h1.5A2.25 2.25 0 0 1 18 6.75v1.5" />
    <path d="M12 12.75V11.25a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v1.5" />
    <path d="M12 17.25V15.75a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v1.5" />
    <path d="M6 13.5v-3A2.25 2.25 0 0 1 8.25 8.25h1.5A2.25 2.25 0 0 1 12 10.5v3" />
  </svg>
);

export const HeartIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
);

export const SparklesIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.25c.39 0 .77.037 1.14.108a9 9 0 0 1 7.035 7.035A9.003 9.003 0 0 1 21.75 12c0 .39-.037.77-.108 1.14a9 9 0 0 1-7.035 7.035A9.003 9.003 0 0 1 12 21.75c-.39 0-.77-.037-1.14-.108a9 9 0 0 1-7.035-7.035A9.003 9.003 0 0 1 2.25 12c0-.39.037-.77.108-1.14a9 9 0 0 1 7.035-7.035A9.003 9.003 0 0 1 12 2.25zM12 8.25a.75.75 0 0 1 .75.75V12a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1 0-1.5H12V9a.75.75 0 0 1-.75-.75z" />
        <path d="M8.25 12a.75.75 0 0 1-.75.75H6a.75.75 0 0 1 0-1.5h1.5a.75.75 0 0 1 .75.75zM12 15.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75zM15.75 12a.75.75 0 0 1 .75.75h1.5a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75z" />
    </svg>
);
