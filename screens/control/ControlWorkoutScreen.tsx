import React, { useState, useEffect } from 'react';
import { ControlLevel, ControlExercise } from '../../types';
import { useProgress } from '../../hooks/useProgress';
import LevelIntroModal from './LevelIntroModal';
// Fix: Import Card component to resolve 'Cannot find name 'Card'' error.
import Card from '../../components/Card';

interface ControlWorkoutScreenProps {
  level: ControlLevel;
  onFinish: () => void;
}

const ControlWorkoutScreen: React.FC<ControlWorkoutScreenProps> = ({ level, onFinish }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentRep, setCurrentRep] = useState(1);
  const [isHolding, setIsHolding] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showIntro, setShowIntro] = useState(true);

  const { completeControlLevel } = useProgress();
  const currentExercise = level.exercises[currentExerciseIndex];

  useEffect(() => {
      if (showIntro) return;

      if (!currentExercise) {
        completeControlLevel(level.level);
        alert(`Parabéns! Nível ${level.level} concluído. Hoje você aumentou seu domínio. Próxima etapa desbloqueada!`);
        onFinish();
        return;
      }
  
      const interval = setInterval(() => {
        setTimer(t => t > 0 ? t - 1 : 0);
      }, 1000);
  
      if (timer === 0) {
        if (isHolding) { // Transition from Hold to Rest
          setIsHolding(false);
          setTimer(currentExercise.restTime);
          if (currentRep >= currentExercise.reps) {
             // Move to next exercise
             setCurrentExerciseIndex(prev => prev + 1);
          } else {
             setCurrentRep(r => r + 1);
          }
        } else { // Transition from Rest to Hold
          if (currentRep <= currentExercise.reps) {
            setIsHolding(true);
            setTimer(currentExercise.holdTime);
          }
        }
      }
  
      return () => clearInterval(interval);
    }, [timer, isHolding, currentRep, currentExercise, level, onFinish, completeControlLevel, currentExerciseIndex, showIntro]);
  
  const startWorkout = () => {
    setShowIntro(false);
    setIsHolding(false); // Start with a rest/prep period
    setTimer(3); // 3 second prep time
  };
  
  if (showIntro) {
      return <LevelIntroModal level={level} onStart={startWorkout} />;
  }
  
  if (!currentExercise) {
      return (
          <div className="fixed inset-0 bg-background z-50 p-5 flex flex-col justify-center items-center">
              <h2 className="text-2xl font-bold text-text-primary">Nível Concluído!</h2>
          </div>
      )
  }

  const totalDuration = currentExercise.reps * (currentExercise.holdTime + currentExercise.restTime);
  const elapsed = (currentRep - 1) * (currentExercise.holdTime + currentExercise.restTime) + (isHolding ? currentExercise.holdTime - timer : 0);
  const progressPercentage = totalDuration > 0 ? (elapsed / totalDuration) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-background z-50 p-5 flex flex-col justify-between animate-fade-in">
      <div>
        <div className="flex justify-between items-baseline">
            <h2 className="text-2xl font-bold text-text-primary">{currentExercise.name}</h2>
            <span className="font-bold text-text-secondary">Rep: {currentRep}/{currentExercise.reps}</span>
        </div>
        <p className="text-text-secondary mt-1">{currentExercise.description}</p>
        
        <div className="w-full h-48 rounded-lg mt-6 flex items-center justify-center">
            <div className={`
              w-40 h-40 
              bg-brand-gradient 
              rounded-full 
              flex items-center justify-center 
              transition-transform duration-500 ease-in-out
              shadow-lg
              ${isHolding ? 'scale-75' : 'scale-100'}
            `}>
               {/* Futuramente, o GIF pode ser um background para este círculo */}
            </div>
        </div>
        
        <div className="text-center mt-8">
            <p className="text-7xl font-bold bg-clip-text text-transparent bg-brand-gradient">{timer}</p>
            <p className="text-3xl font-semibold text-text-primary mt-2">{isHolding ? 'CONTRAI' : 'RELAXA'}</p>
            {currentExercise.breathingCue && <p className="text-text-secondary mt-2">{isHolding ? currentExercise.breathingCue.split(',')[0] : currentExercise.breathingCue.split(',')[1]}</p>}
        </div>

        <div className="mt-8">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-brand-gradient h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
            </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <Card className="bg-orange-50 border-orange-200">
            <p><span className="font-bold">Dica Alfa:</span> {currentExercise.tip}</p>
        </Card>
        <button onClick={onFinish} className="w-full bg-gray-200 text-text-secondary font-bold py-3 px-4 rounded-lg">
            Sair do Treino
        </button>
      </div>
    </div>
  );
};

export default ControlWorkoutScreen;