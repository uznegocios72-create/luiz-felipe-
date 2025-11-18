import React from 'react';
import { NotificationBellIcon } from './icons/ReminderIcon';

interface ReminderAlertProps {
  onDismiss: () => void;
  onAction: () => void;
}

const ReminderAlert: React.FC<ReminderAlertProps> = ({ onDismiss, onAction }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-5 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center flex flex-col items-center">
        <div className="mb-4">
          <NotificationBellIcon />
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Continue sua jornada!</h2>
        <p className="text-text-secondary mb-6">
          Você ainda não completou seu protocolo de hoje. Lembre-se, a consistência é a chave para o sucesso.
        </p>

        <button
          onClick={onAction}
          className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity"
        >
          Vamos Lá!
        </button>

        <button onClick={onDismiss} className="mt-3 text-sm text-gray-500 font-medium">
          Agora Não
        </button>
      </div>
    </div>
  );
};

export default ReminderAlert;
