
import React from 'react';
import type { StrategicPosition } from '../types';
import { BenefitIcon } from './icons/BenefitIcon';

interface PositionDetailModalProps {
    position: StrategicPosition;
    onClose: () => void;
}

const DetailSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <div>
        <h3 className="font-semibold text-text-primary mb-2 border-b border-gray-200 pb-1">{title}</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{children}</p>
    </div>
);


const PositionDetailModal: React.FC<PositionDetailModalProps> = ({ position, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[95vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
                    <h2 className="text-xl font-bold text-text-primary">{position.name}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
                </div>
                <div className="p-4 space-y-4 overflow-y-auto">
                    <DetailSection title="Instruções Técnicas">
                        {position.instructions}
                    </DetailSection>
                    <DetailSection title="Dicas de Controle">
                        {position.controlTips}
                    </DetailSection>
                     <DetailSection title="Como Respirar">
                        {position.breathing}
                    </DetailSection>
                     <DetailSection title="Como Manter o Ritmo Seguro">
                        {position.rhythm}
                    </DetailSection>

                    <div>
                        <h3 className="font-semibold text-text-primary mb-2 border-b border-gray-200 pb-1">Benefícios Estratégicos</h3>
                        <ul className="space-y-2">
                            {position.benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start">
                                    <BenefitIcon />
                                    <span className="text-sm text-text-secondary">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                 <div className="p-4 flex-shrink-0 border-t border-gray-200">
                    <button onClick={onClose} className="w-full text-white font-bold py-2 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90">
                        Entendido
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PositionDetailModal;