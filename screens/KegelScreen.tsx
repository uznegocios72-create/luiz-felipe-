import React, { useState, useEffect } from 'react';
import { KEGEL_WORKOUTS } from '../constants';
import type { KegelExercise, KegelWorkout } from '../types';
import Card from '../components/Card';
import { useProgress } from '../hooks/useProgress';
import { FavoriteIcon } from '../components/icons/FavoriteIcon';
import { CheckIcon } from '../components/icons/CheckIcon';
import ControlJourneyScreen from './control/ControlJourneyScreen';
import { TipCheckIcon } from '../components/icons/TipCheckIcon';

interface KegelScreenProps {
  startExerciseId?: string | null;
  clearStartExercise: () => void;
}

const ErectionWorkoutSession: React.FC<{ exercise: KegelExercise, onFinish: () => void }> = ({ exercise, onFinish }) => {
    const [currentSet, setCurrentSet] = useState(1);
    const [isTipsExpanded, setIsTipsExpanded] = useState(false);
    const { completeWorkout } = useProgress();

    const handleNext = () => {
        const isLastSet = currentSet === exercise.sets;

        if (isLastSet) {
            completeWorkout(exercise.id);
            alert("Treino Concluído!");
            onFinish();
        } else {
            setCurrentSet(currentSet + 1);
        }
    };

    const isLastSet = currentSet === exercise.sets;

    return (
        <div className="fixed inset-0 bg-background z-50 p-5 flex flex-col animate-fade-in">
            <div className="flex-grow overflow-y-auto pb-4">
                <h2 className="text-2xl font-bold text-text-primary">{exercise.name}</h2>
                <p className="text-text-secondary">{exercise.description}</p>
                
                <div className="aspect-square w-full rounded-lg mt-6 bg-gray-200 flex items-center justify-center overflow-hidden shadow-inner">
                    {exercise.id === 'e1' ? (
                        <img src="https://s12.gifyu.com/images/b9hPF.gif" alt={exercise.name} className="w-full h-full object-cover" />
                    ) : exercise.id === 'e2' ? (
                        <img src="https://s12.gifyu.com/images/b9he6.gif" alt={exercise.name} className="w-full h-full object-cover" />
                    ) : exercise.id === 'e3' ? (
                        <img src="https://s12.gifyu.com/images/b9k2k.gif" alt={exercise.name} className="w-full h-full object-cover" />
                    ) : (
                        <p className="text-gray-500 font-bold text-xl">Espaço para GIF</p>
                    )}
                </div>

                <div className="text-center mt-6">
                    <p className="text-lg text-text-secondary">Série</p>
                    <p className="text-6xl font-bold bg-clip-text text-transparent bg-brand-gradient w-32 text-center mx-auto">
                        {currentSet} <span className="text-4xl text-gray-400 font-medium">/ {exercise.sets}</span>
                    </p>
                    <p className="text-lg text-text-primary font-semibold mt-1">{exercise.reps} Repetições</p>
                </div>
            </div>

            <div className="flex-shrink-0 pt-4 border-t border-gray-200 space-y-4">
                 {exercise.tips && exercise.tips.length > 0 && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg">
                        <button
                            onClick={() => setIsTipsExpanded(!isTipsExpanded)}
                            className="w-full flex justify-between items-center p-3 text-left"
                            aria-expanded={isTipsExpanded}
                            aria-controls="tips-content"
                        >
                            <span className="font-bold text-orange-800">Dicas Alfa</span>
                            <svg
                                className={`w-5 h-5 text-orange-800 transition-transform duration-300 ${isTipsExpanded ? 'rotate-180' : ''}`}
                                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>
                        <div
                            id="tips-content"
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${isTipsExpanded ? 'max-h-96' : 'max-h-0'}`}
                        >
                            <div className="p-3 pt-0">
                                <ul className="space-y-2">
                                    {exercise.tips.map((tip, index) => (
                                        <li key={index} className="flex items-start">
                                            <TipCheckIcon />
                                            <span className="text-sm text-text-secondary">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                 )}
                <button
                    onClick={handleNext}
                    className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity"
                >
                    {isLastSet ? 'Finalizar Treino' : 'Próxima Série'}
                </button>
                <button onClick={onFinish} className="w-full bg-gray-200 text-text-secondary font-bold py-3 px-4 rounded-lg">
                    Sair
                </button>
            </div>
        </div>
    );
};


const ErectionExerciseCard: React.FC<{ exercise: KegelExercise, onStart: (ex: KegelExercise) => void }> = ({ exercise, onStart }) => {
    return (
        <Card className="space-y-4">
            <div className="flex space-x-4">
                <div className="w-24 h-24 rounded-lg flex-shrink-0 flex items-center justify-center bg-gray-200 overflow-hidden">
                    {exercise.id === 'e1' ? (
                        <img src="https://s12.gifyu.com/images/b9hPF.gif" alt={exercise.name} className="w-full h-full object-cover" />
                    ) : exercise.id === 'e2' ? (
                        <img src="https://s12.gifyu.com/images/b9he6.gif" alt={exercise.name} className="w-full h-full object-cover" />
                    ) : exercise.id === 'e3' ? (
                        <img src="https://s12.gifyu.com/images/b9k2k.gif" alt={exercise.name} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-gray-500 text-xs font-semibold text-center p-1">GIF {exercise.id.slice(1)}</span>
                    )}
                </div>
                <div className="flex-grow">
                    <h3 className="text-lg font-bold text-text-primary">{exercise.name}</h3>
                    <p className="text-sm text-text-secondary mt-1">{exercise.description}</p>
                </div>
            </div>
            
            <div>
                <h4 className="font-semibold text-text-primary mb-2">Instruções</h4>
                <div className="text-sm text-text-secondary font-medium p-3 bg-gray-50 rounded-lg flex justify-around text-center">
                    <span><span className="font-bold text-brand-primary text-lg block">{exercise.sets}</span> Séries</span>
                    <span><span className="font-bold text-brand-primary text-lg block">{exercise.reps}</span> Repetições</span>
                </div>
            </div>

            {exercise.tips && exercise.tips.length > 0 && (
                <div>
                    <h4 className="font-semibold text-text-primary mb-2">Dicas Rápidas</h4>
                    <ul className="space-y-2">
                        {exercise.tips.map((tip, index) => (
                            <li key={index} className="flex items-start">
                                <TipCheckIcon />
                                <span className="text-sm text-text-secondary">{tip}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <button
                onClick={() => onStart(exercise)}
                className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity"
            >
                Iniciar Treino
            </button>
        </Card>
    );
};


const KegelScreen: React.FC<KegelScreenProps> = ({ startExerciseId, clearStartExercise }) => {
  const [activeWorkout, setActiveWorkout] = useState<KegelExercise | null>(null);
  const [activeTab, setActiveTab] = useState<'controle' | 'erecao' | 'favoritos'>('controle');
  const { progress, toggleFavoriteWorkout, setLastSession } = useProgress();
  const allExercises = KEGEL_WORKOUTS.flatMap(w => w.exercises);

  useEffect(() => {
    if (startExerciseId) {
      const exerciseToStart = allExercises.find(ex => ex.id === startExerciseId);
      if (exerciseToStart) {
        setActiveWorkout(exerciseToStart);
      }
      clearStartExercise();
    }
  }, [startExerciseId, clearStartExercise, allExercises]);

  const handleSelectExercise = (exercise: KegelExercise) => {
    setLastSession({ type: 'workout', id: exercise.id });
    setActiveWorkout(exercise);
  };
  
  const favoritedExercises = allExercises.filter(ex => progress.favoriteWorkouts.includes(ex.id));

  if (activeWorkout) {
    // Apenas exercícios de ereção usam esta tela de sessão. O controle tem sua própria.
    return <ErectionWorkoutSession exercise={activeWorkout} onFinish={() => setActiveWorkout(null)} />;
  }
  
  const renderContent = () => {
    switch (activeTab) {
      case 'controle':
        return <ControlJourneyScreen />;
      case 'erecao': {
        const erectionWorkout = KEGEL_WORKOUTS.find(w => w.type === 'erecao');
        if (!erectionWorkout) return <p>Nenhum treino de ereção encontrado.</p>;

        return (
          <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-text-primary">{erectionWorkout.title}</h2>
                <p className="text-text-secondary">{erectionWorkout.description}</p>
            </div>
            <div className="space-y-4">
                {erectionWorkout.exercises.map(ex => (
                    <ErectionExerciseCard key={ex.id} exercise={ex} onStart={handleSelectExercise} />
                ))}
            </div>
            <Card className="text-center bg-gray-50">
                <p className="text-text-secondary font-semibold">Seu treino de ereção está em evolução. Continue executando diariamente para resultados progressivos e comprovados.</p>
            </Card>
          </div>
        );
      }
      case 'favoritos':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-text-primary">Meus Treinos Favoritos</h2>
            {favoritedExercises.length > 0 ? (
              favoritedExercises.map(ex => (
                   <Card key={ex.id} className="flex justify-between items-center p-0" onClick={() => handleSelectExercise(ex)}>
                      <div className="flex-grow p-4 pr-2 flex items-center">
                          {Object.keys(progress.completedWorkouts).includes(ex.id) && <CheckIcon />}
                          <div>
                             <h3 className="font-semibold text-text-primary">{ex.name}</h3>
                             <p className="text-sm text-text-secondary">{ex.level}</p>
                          </div>
                      </div>
                      <div className="flex items-center">
                          <button
                              onClick={(e) => { e.stopPropagation(); toggleFavoriteWorkout(ex.id); }}
                              className="p-3 text-gray-400 hover:text-yellow-500 transition-colors"
                              aria-label="Toggle Favorite"
                          >
                              <FavoriteIcon isFavorited={progress.favoriteWorkouts.includes(ex.id)} />
                          </button>
                          <div className="p-4 cursor-pointer">
                              <div className="w-5 h-5 bg-brand-gradient rounded-full flex items-center justify-center text-white">
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                              </div>
                          </div>
                      </div>
                  </Card>
              ))
            ) : (
              <Card>
                <p className="text-text-secondary text-center">
                  Você ainda não marcou nenhum treino como favorito. Toque na estrela ao lado de um exercício para adicioná-lo aqui.
                </p>
              </Card>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-primary">Treinos Kegel</h1>
      <div className="flex bg-gray-100 p-1 rounded-lg">
          <button onClick={() => setActiveTab('controle')} className={`w-1/3 py-2 rounded-md font-semibold transition-colors ${activeTab === 'controle' ? 'bg-white shadow-sm text-brand-primary' : 'text-text-secondary'}`}>Controle</button>
          <button onClick={() => setActiveTab('erecao')} className={`w-1/3 py-2 rounded-md font-semibold transition-colors ${activeTab === 'erecao' ? 'bg-white shadow-sm text-brand-primary' : 'text-text-secondary'}`}>Ereção</button>
          <button onClick={() => setActiveTab('favoritos')} className={`w-1/3 py-2 rounded-md font-semibold transition-colors ${activeTab === 'favoritos' ? 'bg-white shadow-sm text-brand-primary' : 'text-text-secondary'}`}>Favoritos</button>
      </div>
      {renderContent()}
    </div>
  );
};

export default KegelScreen;