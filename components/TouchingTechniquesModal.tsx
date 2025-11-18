
import React, { useState, useEffect } from 'react';
import { TOUCHING_TECHNIQUES } from '../constants';
import type { TouchingTechnique } from '../types';
import Card from './Card';
import { useProgress } from '../hooks/useProgress';
import { CheckIcon } from './icons/CheckIcon';

const PracticeChecklistItem: React.FC<{ label: string }> = ({ label }) => {
    const [isChecked, setIsChecked] = useState(false);
    return (
        <div onClick={() => setIsChecked(!isChecked)} className={`p-3 rounded-lg cursor-pointer transition-all duration-300 flex items-center ${isChecked ? 'bg-brand-gradient text-white font-semibold' : 'bg-gray-100 text-text-secondary'}`}>
            <div className={`w-5 h-5 rounded-md border-2 ${isChecked ? 'border-white bg-white' : 'border-gray-300'} flex-shrink-0 mr-3 flex items-center justify-center`}>
                {isChecked && <span className="text-brand-primary text-lg font-bold">✔</span>}
            </div>
            {label}
        </div>
    );
};


const PracticeView: React.FC<{ technique: TouchingTechnique; onBack: () => void }> = ({ technique, onBack }) => {
    const [isPracticing, setIsPracticing] = useState(false);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [timer, setTimer] = useState(0);
    const { completeTouchingTechnique } = useProgress();

    const currentStep = technique.practiceSteps[currentStepIndex];

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;
        if (isPracticing && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        } else if (isPracticing && timer === 0) {
            if (currentStepIndex < technique.practiceSteps.length - 1) {
                setCurrentStepIndex(i => i + 1);
                setTimer(technique.practiceSteps[currentStepIndex + 1].duration);
            } else {
                setIsPracticing(false);
                completeTouchingTechnique(technique.id);
            }
        }
        return () => { if (interval) clearInterval(interval); };
    }, [isPracticing, timer, currentStepIndex, technique, completeTouchingTechnique]);
    
    const handleStart = () => {
        setIsPracticing(true);
        setCurrentStepIndex(0);
        setTimer(technique.practiceSteps[0].duration);
    };

    const totalDuration = technique.practiceSteps.reduce((sum, step) => sum + step.duration, 0);
    const elapsedDuration = technique.practiceSteps.slice(0, currentStepIndex).reduce((sum, step) => sum + step.duration, 0) + (currentStep ? currentStep.duration - timer : 0);
    const progressPercentage = totalDuration > 0 ? (elapsedDuration / totalDuration) * 100 : 0;
    
    return (
        <div className="p-4 space-y-4 animate-fade-in">
             <style>{`
                @keyframes pulse-effect {
                    0%, 100% { transform: scale(1); opacity: 0.7; }
                    50% { transform: scale(1.1); opacity: 1; }
                }
                .animate-pulse-rhythm {
                    animation: pulse-effect 1s ease-in-out infinite;
                }
            `}</style>
            <div className="flex items-center space-x-3 mb-4">
                <button onClick={onBack} className="text-gray-500 hover:text-brand-primary">&larr; Voltar</button>
                <h3 className="text-xl font-bold text-text-primary">{technique.name}</h3>
            </div>
            <p className="text-text-secondary">{technique.description}</p>
            
            {!isPracticing ? (
                 <button onClick={handleStart} className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity">
                    Praticar Agora
                </button>
            ) : (
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                    {technique.name === "Ritmo Guiado" ? (
                        <div className="w-24 h-24 rounded-full bg-brand-gradient mx-auto flex items-center justify-center animate-pulse-rhythm mb-4">
                            <p className="text-5xl font-bold text-white">{timer}</p>
                        </div>
                    ) : (
                        <p className="text-6xl font-bold bg-clip-text text-transparent bg-brand-gradient">{timer}</p>
                    )}
                    <p className="text-xl font-semibold text-text-primary mt-2">{currentStep.instruction}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                        <div className="bg-brand-gradient h-2.5 rounded-full" style={{ width: `${progressPercentage}%`, transition: 'width 0.5s linear' }}></div>
                    </div>
                </div>
            )}
            
            <div>
                <h4 className="font-bold text-text-primary mb-2">Checklist de Prática</h4>
                <div className="space-y-2">
                    {technique.checklist.map(item => <PracticeChecklistItem key={item} label={item} />)}
                </div>
            </div>
        </div>
    );
};

const SummaryView: React.FC<{ onAcknowledge: () => void; }> = ({ onAcknowledge }) => {
    const { progress, toggleFavoriteTechnique } = useProgress();
    const handleAddToPregame = () => {
        Object.keys(progress.completedTouchingTechniques).forEach(id => {
            if (!progress.favoriteTechniques.includes(id)) {
                toggleFavoriteTechnique(id);
            }
        });
        alert('Técnicas concluídas adicionadas aos seus favoritos do Pré-Jogo!');
        onAcknowledge();
    };

    return (
        <div className="p-6 text-center animate-fade-in flex flex-col justify-center items-center h-full">
            <h3 className="text-2xl font-bold text-text-primary">Excelente!</h3>
            <p className="text-text-secondary mt-2 mb-6">Você dominou as técnicas fundamentais de toque consciente.</p>
             <button
                onClick={handleAddToPregame}
                className="w-full max-w-xs text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90"
            >
                Adicionar ao meu Pré-Jogo
            </button>
        </div>
    );
}

const TouchingTechniquesModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [selectedTechnique, setSelectedTechnique] = useState<TouchingTechnique | null>(null);
    const { progress } = useProgress();
    const allTechniquesCompleted = Object.keys(progress.completedTouchingTechniques).length === TOUCHING_TECHNIQUES.length;
    
    if (selectedTechnique) {
        return (
            <div className="fixed inset-0 bg-white z-50 animate-fade-in">
                <PracticeView technique={selectedTechnique} onBack={() => setSelectedTechnique(null)} />
            </div>
        )
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
                    <h2 className="text-xl font-bold text-text-primary">5 Técnicas do Toque</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
                </div>

                {allTechniquesCompleted ? (
                    <SummaryView onAcknowledge={onClose} />
                ) : (
                    <div className="overflow-y-auto p-4 space-y-4">
                        <p className="text-center text-text-secondary">Conexão, presença e controle começam pelo toque certo.</p>
                        {TOUCHING_TECHNIQUES.map(tech => {
                            const isCompleted = progress.completedTouchingTechniques[tech.id];
                            return (
                                <Card key={tech.id} onClick={() => setSelectedTechnique(tech)} className="flex items-center space-x-4 p-3">
                                    <div className="flex-shrink-0">{<tech.icon />}</div>
                                    <div className="flex-grow">
                                        <h4 className="font-bold text-text-primary">{tech.name}</h4>
                                        <p className="text-sm text-text-secondary">{tech.description}</p>
                                    </div>
                                    {isCompleted && (
                                        <div className="w-6 h-6 flex-shrink-0 mr-1 flex items-center justify-center bg-green-500 rounded-full">
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                    )}
                                </Card>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TouchingTechniquesModal;
