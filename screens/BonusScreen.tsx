


import React, { useState } from 'react';
import Card from '../components/Card';
import { BONUS_ITEMS } from '../constants';
import { useProgress } from '../hooks/useProgress';
import { CheckIcon } from '../components/icons/CheckIcon';
import SOSModal from '../components/SOSModal';
import PositionsGuideModal from '../components/PositionsGuideModal';
import TouchingTechniquesModal from '../components/TouchingTechniquesModal';

const BonusScreen: React.FC = () => {
  const { progress, accessBonus } = useProgress();
  const [isSosModalOpen, setIsSosModalOpen] = useState(false);
  const [isPositionsModalOpen, setIsPositionsModalOpen] = useState(false);
  const [isTechniquesModalOpen, setIsTechniquesModalOpen] = useState(false);

  const handleAccessBonus = (bonusId: string) => {
    accessBonus(bonusId);
    if (bonusId === 'b1') {
      setIsSosModalOpen(true);
    } else if (bonusId === 'b2') {
      setIsTechniquesModalOpen(true);
    } else if (bonusId === 'b3') {
      setIsPositionsModalOpen(true);
    } else {
      const bonusTitle = BONUS_ITEMS.find(b => b.id === bonusId)?.title || 'este bônus';
      alert(`Conteúdo para "${bonusTitle}" em breve.`);
    }
  };

  return (
    <>
      {isSosModalOpen && <SOSModal onClose={() => setIsSosModalOpen(false)} />}
      {isPositionsModalOpen && <PositionsGuideModal onClose={() => setIsPositionsModalOpen(false)} />}
      {isTechniquesModalOpen && <TouchingTechniquesModal onClose={() => setIsTechniquesModalOpen(false)} />}
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-text-primary">Conteúdo Bônus</h1>
        <p className="text-text-secondary">Acesse materiais exclusivos para acelerar ainda mais seus resultados e dominar a arte da performance.</p>

        <div className="space-y-4">
          {BONUS_ITEMS.map(bonus => {
            const isAccessed = progress.accessedBonuses.includes(bonus.id);
            const isSOS = bonus.id === 'b1';
            return (
              <Card 
                key={bonus.id} 
                className={`text-center ${isSOS ? 'animate-pulse-red rounded-xl' : ''}`} 
                onClick={() => handleAccessBonus(bonus.id)}
              >
                <div className="flex flex-col items-center relative">
                    {isAccessed && (
                      <div className="absolute top-0 right-0">
                        <CheckIcon />
                      </div>
                    )}
                    <bonus.icon />
                    <h2 className="text-lg font-bold text-text-primary mt-2">{bonus.title}</h2>
                    <p className="text-sm text-text-secondary mt-1">{bonus.description}</p>
                    <button className="mt-4 text-white bg-brand-gradient font-semibold py-2 px-6 rounded-lg text-sm">
                        Acessar Conteúdo
                    </button>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  );
};

export default BonusScreen;
