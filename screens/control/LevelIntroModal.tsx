import React from 'react';
import type { ControlLevel } from '../../types';

interface LevelIntroModalProps {
    level: ControlLevel;
    onStart: () => void;
}

const LevelIntroModal: React.FC<LevelIntroModalProps> = ({ level, onStart }) => {
    return (
        <div className="fixed inset-0 bg-background z-50 p-5 flex flex-col justify-center items-center text-center animate-fade-in">
            <div className="w-full max-w-sm">
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center bg-brand-gradient text-white font-bold text-4xl mb-6">
                    {level.level}
                </div>
                <h1 className="text-3xl font-bold text-text-primary">{level.title}</h1>
                <p className="text-text-secondary mt-2 mb-6">{level.description}</p>
                
                <div className="bg-gray-100 p-4 rounded-lg text-left mb-8">
                    <h3 className="font-bold text-text-primary mb-2">{level.miniLesson.title}</h3>
                    <p className="text-sm text-text-secondary">{level.miniLesson.content}</p>
                </div>

                <button
                    onClick={onStart}
                    className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity"
                >
                    Iniciar Nível {level.level}
                </button>
            </div>
        </div>
    );
};

export default LevelIntroModal;
