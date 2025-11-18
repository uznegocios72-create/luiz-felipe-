
import React, { useState } from 'react';
import { STRATEGIC_POSITIONS } from '../constants';
import type { StrategicPosition } from '../types';
import PositionCard from './PositionCard';
import PositionDetailModal from './PositionDetailModal';
import { useProgress } from '../hooks/useProgress';

interface PositionsGuideModalProps {
    onClose: () => void;
}

type FilterType = 'Todos' | 'Iniciante' | 'Intermediário' | 'Avançado' | 'Favoritas';

const PositionsGuideModal: React.FC<PositionsGuideModalProps> = ({ onClose }) => {
    const [selectedPosition, setSelectedPosition] = useState<StrategicPosition | null>(null);
    const [activeFilter, setActiveFilter] = useState<FilterType>('Todos');
    const { progress, completePosition } = useProgress();

    const handleViewDetails = (position: StrategicPosition) => {
        completePosition(position.id);
        setSelectedPosition(position);
    };

    const filteredPositions = STRATEGIC_POSITIONS.filter(pos => {
        if (activeFilter === 'Todos') return true;
        if (activeFilter === 'Favoritas') return progress.favoritePositions.includes(pos.id);
        return pos.level === activeFilter;
    });

    const filters: FilterType[] = ['Todos', 'Iniciante', 'Intermediário', 'Avançado', 'Favoritas'];

    return (
        <>
            {selectedPosition && (
                <PositionDetailModal
                    position={selectedPosition}
                    onClose={() => setSelectedPosition(null)}
                />
            )}
            <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-fade-in">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] flex flex-col">
                    <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
                        <h2 className="text-xl font-bold text-text-primary">Guia de 12 Posições</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
                    </div>
                    
                    <div className="p-4 flex-shrink-0">
                         <div className="flex-shrink-0 overflow-x-auto pb-2 -mx-4 px-4">
                            <div className="flex space-x-2">
                                {filters.map(filter => (
                                    <button
                                        key={filter}
                                        onClick={() => setActiveFilter(filter)}
                                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${activeFilter === filter ? 'bg-brand-gradient text-white' : 'bg-gray-100 text-text-secondary'}`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="overflow-y-auto p-4 pt-0 space-y-4 flex-grow">
                        {filteredPositions.length > 0 ? filteredPositions.map(position => (
                            <PositionCard 
                                key={position.id} 
                                position={position} 
                                onViewDetails={() => handleViewDetails(position)} 
                            />
                        )) : (
                            <div className="text-center py-10">
                                <p className="text-text-secondary">Nenhuma posição encontrada.</p>
                                <p className="text-sm text-gray-400 mt-1">
                                    {activeFilter === 'Favoritas' ? 'Marque suas posições preferidas clicando no coração.' : 'Tente um filtro diferente.'}
                                </p>
                            </div>
                        )}
                    </div>
                     <p className="text-center text-sm font-semibold text-text-secondary p-4 border-t border-gray-200 flex-shrink-0">
                        Dominar o controle é dominar o ritmo. Evolua no seu tempo.
                    </p>
                </div>
            </div>
        </>
    );
};

export default PositionsGuideModal;