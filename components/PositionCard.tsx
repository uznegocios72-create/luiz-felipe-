
import React from 'react';
import type { StrategicPosition } from '../types';
import { useProgress } from '../hooks/useProgress';
import { HeartFavoriteIcon } from './icons/HeartFavoriteIcon';

interface PositionCardProps {
    position: StrategicPosition;
    onViewDetails: () => void;
}

const getLevelStyles = (level: 'Iniciante' | 'Intermediário' | 'Avançado') => {
    switch (level) {
        case 'Iniciante': return 'bg-green-100 text-green-800';
        case 'Intermediário': return 'bg-yellow-100 text-yellow-800';
        case 'Avançado': return 'bg-red-100 text-red-800';
    }
}

const PositionCard: React.FC<PositionCardProps> = ({ position, onViewDetails }) => {
    const { progress, toggleFavoritePosition } = useProgress();
    const isFavorited = progress.favoritePositions.includes(position.id);
    const isCompleted = progress.completedPositions[position.id];

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleFavoritePosition(position.id);
    };

    const isImageUrl = position.imagePlaceholder.startsWith('http');

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer" onClick={onViewDetails}>
            <div className="flex items-start space-x-4">
                <div className={`w-24 h-24 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden relative ${!isImageUrl ? position.imagePlaceholder : ''}`}>
                     {isImageUrl ? (
                        <img src={position.imagePlaceholder} alt={position.name} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-gray-500 text-xs font-semibold text-center p-1">Imagem</span>
                    )}
                     {isCompleted && (
                        <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1 shadow-md">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                    )}
                </div>
                <div className="flex-grow">
                    <div className="flex justify-between items-start">
                        <h3 className="text-lg font-bold text-text-primary pr-2">{position.name}</h3>
                        <button onClick={handleFavoriteClick} className="p-1 -mr-1 -mt-1">
                            <HeartFavoriteIcon isFavorited={isFavorited} />
                        </button>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${getLevelStyles(position.level)}`}>
                        {position.level}
                    </span>
                    <p className="text-sm text-text-secondary mt-2">{position.description}</p>
                </div>
            </div>
        </div>
    );
};

export default PositionCard;