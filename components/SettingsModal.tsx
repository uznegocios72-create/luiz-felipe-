import React from 'react';

interface SettingsModalProps {
  onClose: () => void;
  onReset: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onReset }) => {
  const handleResetClick = () => {
    const isConfirmed = window.confirm(
      'Você tem certeza? Todo o seu progresso será apagado permanentemente. Esta ação não pode ser desfeita.'
    );
    if (isConfirmed) {
      onReset();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-5 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text-primary">Ajustes</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-4">
            <div>
                <h3 className="font-semibold text-text-primary">Resetar Progresso</h3>
                <p className="text-sm text-text-secondary mt-1">
                    Isso apagará todo o seu histórico de treinos, áudios e conquistas. Use com cuidado.
                </p>
            </div>
            <button
              onClick={handleResetClick}
              className="w-full bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
            >
              Resetar Meu Progresso
            </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;