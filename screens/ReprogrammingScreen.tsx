import React, { useState } from 'react';
import { AUDIO_TRACKS } from '../constants';
import Card from '../components/Card';
import { useProgress } from '../hooks/useProgress';
import { CheckIcon } from '../components/icons/CheckIcon';
import GuidedMeditationModal from '../components/GuidedMeditationModal';
import { ReadIcon } from '../components/icons/ReadIcon';
import type { AudioTrack } from '../types';

const ReprogrammingScreen: React.FC = () => {
    const { progress, listenToAudio, updateEbookStatus } = useProgress();
    const { listenedAudios } = progress;
    const [selectedMeditation, setSelectedMeditation] = useState<AudioTrack | null>(null);

    const handleTrackSelect = (track: AudioTrack) => {
        if (track.meditationContent) {
            setSelectedMeditation(track);
        } else {
            alert(`Tocando áudio ${track.title}. O progresso será salvo.`);
            listenToAudio(track.id);
        }
    };

    const handleCloseMeditation = () => {
        if (selectedMeditation) {
            listenToAudio(selectedMeditation.id);
            setSelectedMeditation(null);
        }
    };

  return (
    <>
      {selectedMeditation && <GuidedMeditationModal track={selectedMeditation} onClose={handleCloseMeditation} />}
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-text-primary">Reprogramação Mente & Corpo</h1>

        <div>
          <h2 className="text-xl font-bold text-text-primary mb-2">Áudios Hipnoterapêuticos Guiados</h2>
          <div className="space-y-3">
              {AUDIO_TRACKS.map(track => {
                  const isListened = Object.keys(listenedAudios).includes(track.id);
                  const isMeditation = !!track.meditationContent;
                  return (
                   <Card key={track.id} onClick={() => handleTrackSelect(track)} className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-brand-gradient rounded-lg flex items-center justify-center relative">
                          {isMeditation ? <ReadIcon /> : (
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          )}
                          {isListened && (
                              <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5">
                                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                              </div>
                          )}
                      </div>
                      <div className="flex-1">
                          <h3 className="font-semibold text-text-primary">{track.title}</h3>
                          <p className="text-sm text-text-secondary">{track.category} • {track.duration} min</p>
                      </div>
                  </Card>
                  )
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default ReprogrammingScreen;