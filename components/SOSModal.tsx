
import React, { useState, useEffect } from 'react';
import { BreathingIcon, RelaxationIcon, FocusIcon } from './icons/SOSIcons';

const SOSModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [timerSeconds, setTimerSeconds] = useState(30);
    const [isTimerActive, setIsTimerActive] = useState(false);
    const [timerMessage, setTimerMessage] = useState('Inspire profundamente...');
    const [runningTechnique, setRunningTechnique] = useState<string | null>(null);
    const [checkedItems, setCheckedItems] = useState<string[]>([]);

    const timerMessages = ['Solte devagar...', 'Deixe a tensão sair...', 'Inspire profundamente...'];

    useEffect(() => {
        // Fix: Use ReturnType<typeof setInterval> for browser compatibility instead of NodeJS.Timeout.
        let interval: ReturnType<typeof setInterval> | null = null;
        if (isTimerActive && timerSeconds > 0) {
            interval = setInterval(() => {
                setTimerSeconds(s => s - 1);
                if ((30 - timerSeconds) % 5 === 0 && timerSeconds > 1) {
                    setTimerMessage(prev => {
                        const currentIndex = timerMessages.indexOf(prev);
                        return timerMessages[(currentIndex + 1) % timerMessages.length];
                    });
                }
            }, 1000);
        } else if (timerSeconds === 0) {
            setIsTimerActive(false);
            setTimerSeconds(30);
            setTimerMessage('Inspire profundamente...');
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isTimerActive, timerSeconds, timerMessages]);

    const handleStartTimer = () => {
        setTimerSeconds(30);
        setIsTimerActive(true);
    };

    const handleStartTechnique = (id: string) => {
        setRunningTechnique(id);
        setTimeout(() => setRunningTechnique(null), 1500); // Animation duration
    };

    const handleCheckItem = (id: string) => {
        setCheckedItems(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const techniques = [
        { id: 't1', icon: <BreathingIcon />, title: 'Respiração de Descompressão', description: 'Zere a tensão no peito e recupere controle interno.' },
        { id: 't2', icon: <RelaxationIcon />, title: 'Relaxamento Perineal', description: 'Reduza o reflexo ejaculatório relaxando o músculo oposto ao PC.' },
        { id: 't3', icon: <FocusIcon />, title: 'Controle do Foco', description: 'Ative a presença e diminua pensamentos acelerados.' },
    ];
    
    const checklistItems = [
        { id: 'c1', label: 'Respiração controlada' },
        { id: 'c2', label: 'Tensão corporal baixa' },
        { id: 'c3', label: 'Músculo PC preparado' },
        { id: 'c4', label: 'Foco mental estabilizado' },
        { id: 'c5', label: 'Confiança ativada' },
    ];

    const allChecked = checkedItems.length === checklistItems.length;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
             <style>{`
                @keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }
                .animate-fade-in { animation: fade-in 0.3s ease-out; }
                @keyframes progress-bar { 0% { width: 0%; } 100% { width: 100%; } }
                .animate-progress-bar { animation: progress-bar 1.5s ease-out; }
            `}</style>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] flex flex-col animate-fade-in">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
                    <h2 className="text-xl font-bold text-text-primary">SOS Protocolo Pré-Jogo</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
                </div>
                <div className="overflow-y-auto p-4 space-y-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-bold text-lg text-text-primary">Timer de Emergência</h3>
                        {isTimerActive ? (
                            <div className="my-2">
                                <p className="text-6xl font-bold bg-clip-text text-transparent bg-brand-gradient">{timerSeconds}</p>
                                <p className="text-text-secondary animate-pulse">{timerMessage}</p>
                            </div>
                        ) : (
                            <button onClick={handleStartTimer} className="my-4 w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90">
                                Iniciar Reset Rápido
                            </button>
                        )}
                    </div>

                    <div>
                        <h3 className="font-bold text-lg text-text-primary mb-3">Guia de 3 Técnicas Rápidas</h3>
                        <div className="space-y-3">
                            {techniques.map(tech => (
                                <div key={tech.id} className="bg-white border border-gray-200 rounded-lg p-3">
                                    <div className="flex items-center space-x-3">
                                        {tech.icon}
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-text-primary">{tech.title}</h4>
                                            <p className="text-sm text-text-secondary">{tech.description}</p>
                                        </div>
                                        <button onClick={() => handleStartTechnique(tech.id)} className="text-xs bg-gray-200 text-text-secondary font-semibold py-1 px-3 rounded-md hover:bg-gray-300">Fazer</button>
                                    </div>
                                    {runningTechnique === tech.id && (
                                        <div className="w-full bg-gray-200 rounded-full h-1 mt-2 overflow-hidden">
                                            <div className="bg-brand-gradient h-1 rounded-full animate-progress-bar"></div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg text-text-primary mb-2">Checklist de Prontidão</h3>
                        <div className="space-y-2">
                            {checklistItems.map(item => (
                                <div key={item.id} onClick={() => handleCheckItem(item.id)} className={`p-3 rounded-lg cursor-pointer transition-all duration-300 flex items-center ${checkedItems.includes(item.id) ? 'bg-brand-gradient text-white font-semibold' : 'bg-gray-100 text-text-secondary'}`}>
                                    <div className={`w-5 h-5 rounded-md border-2 ${checkedItems.includes(item.id) ? 'border-white bg-white' : 'border-gray-300'} flex-shrink-0 mr-3 flex items-center justify-center`}>
                                        {checkedItems.includes(item.id) && <span className="text-brand-primary text-lg font-bold">✔</span>}
                                    </div>
                                    {item.label}
                                </div>
                            ))}
                        </div>
                        {allChecked && (
                            <p className="text-center font-bold text-green-600 mt-4 animate-fade-in">Pronto. Você está no comando.</p>
                        )}
                    </div>
                    
                    <p className="text-center font-semibold text-text-secondary pt-4 border-t border-gray-200">
                        O controle volta para quem se prepara.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SOSModal;