import React, { useState } from 'react';
import { useProgress } from '../../hooks/useProgress';
import { CONTROL_LEVELS } from '../../constants';
import Card from '../../components/Card';
import { LockIcon } from '../../components/icons/LockIcon';
import { CheckIcon } from '../../components/icons/CheckIcon';
import ControlWorkoutScreen from './ControlWorkoutScreen';

const ControlJourneyScreen: React.FC = () => {
    const { progress } = useProgress();
    const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

    const completedLevelsCount = Object.keys(progress.completedControlLevels).length;
    const currentLevel = completedLevelsCount + 1;
    
    if (selectedLevel !== null) {
        const levelData = CONTROL_LEVELS.find(l => l.level === selectedLevel);
        if (levelData) {
            return <ControlWorkoutScreen level={levelData} onFinish={() => setSelectedLevel(null)} />;
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-text-primary">Jornada do Controle</h2>
                <p className="text-text-secondary">Domine seu reflexo passo a passo, com treinos progressivos e guiados.</p>
            </div>

            <div className="space-y-3">
                {CONTROL_LEVELS.map(level => {
                    const isCompleted = progress.completedControlLevels[level.level];
                    const isLocked = level.level > currentLevel;
                    const isCurrent = level.level === currentLevel;

                    const handleSelect = () => {
                        if (!isLocked) {
                            setSelectedLevel(level.level);
                        }
                    };

                    return (
                        <Card key={level.level} onClick={handleSelect} className={`transition-all ${isLocked ? 'bg-gray-50 opacity-60' : 'hover:shadow-lg'} ${isCurrent ? 'border-2 border-brand-primary' : ''}`}>
                            <div className="flex items-center space-x-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${isLocked ? 'bg-gray-300' : 'bg-brand-gradient'}`}>
                                    {isCompleted ? <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> : level.level}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-text-primary">{level.title}</h3>
                                    <p className="text-sm text-text-secondary">{level.description}</p>
                                </div>
                                {isLocked && <LockIcon />}
                                {!isLocked && !isCompleted && (
                                     <div className="w-5 h-5 bg-brand-gradient rounded-full flex items-center justify-center text-white">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                    </div>
                                )}
                                {isCompleted && <CheckIcon />}
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default ControlJourneyScreen;
