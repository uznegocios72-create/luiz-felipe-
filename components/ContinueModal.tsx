import React from 'react';
import type { ProgressData } from '../types';
import { KEGEL_WORKOUTS, AUDIO_TRACKS } from '../constants';

interface ContinueModalProps {
  session: NonNullable<ProgressData['lastSession']>;
  onContinue: () => void;
  onDismiss: () => void;
}

const ContinueModal: React.FC<ContinueModalProps> = ({ session, onContinue, onDismiss }) => {
  const getSessionName = () => {
    if (session.type === 'workout') {
      const exercise = KEGEL_WORKOUTS.flatMap(w => w.exercises).find(e => e.id === session.id);
      return exercise?.name || 'treino anterior';
    }
    if (session.type === 'audio') {
      const audio = AUDIO_TRACKS.find(a => a.id === session.id);
      return audio?.title || 'áudio anterior';
    }
    return 'sessão anterior';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-5 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center flex flex-col items-center">
        <h2 className="text-xl font-bold text-text-primary mb-2">Bem-vindo de volta!</h2>
        <p className="text-text-secondary mb-6">
          Vimos que você não terminou seu <span className="font-semibold">{getSessionName()}</span>. Quer continuar exatamente de onde parou?
        </p>

        <button
          onClick={onContinue}
          className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity"
        >
          Continuar
        </button>

        <button onClick={onDismiss} className="mt-3 text-sm text-gray-500 font-medium">
          Não, começar de novo
        </button>
      </div>
    </div>
  );
};

export default ContinueModal;