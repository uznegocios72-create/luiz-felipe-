import React from 'react';
import Card from './Card';
import type { AudioTrack } from '../types';

interface GuidedMeditationModalProps {
  track: AudioTrack;
  onClose: () => void;
}

const GuidedMeditationModal: React.FC<GuidedMeditationModalProps> = ({ track, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-5 animate-fade-in">
      <Card className="w-full max-w-md max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-text-primary">{track.title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        <div className="overflow-y-auto space-y-4 text-text-secondary text-lg leading-relaxed pr-2">
            {track.meditationContent?.map((paragraph, index) => (
              <p key={index} style={{ whiteSpace: 'pre-line' }}>{paragraph}</p>
            ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity flex-shrink-0"
        >
          Concluir Meditação
        </button>
      </Card>
    </div>
  );
};

export default GuidedMeditationModal;