import React from 'react';

interface FavoriteIconProps {
  isFavorited: boolean;
}

export const FavoriteIcon: React.FC<FavoriteIconProps> = ({ isFavorited }) => (
  <svg
    className={`w-6 h-6 transition-colors duration-200 ${isFavorited ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.5"
    fill={isFavorited ? "currentColor" : "none"}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);