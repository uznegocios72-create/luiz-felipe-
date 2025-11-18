
import React, { useState } from 'react';
import { TargetIcon, DumbbellIconOnboarding, BrainIconOnboarding, ChartIconOnboarding, RocketIcon } from './icons/OnboardingIcons';

interface OnboardingProps {
  onFinish: () => void;
}

const onboardingSteps = [
  {
    icon: <TargetIcon />,
    title: 'Bem-vindo ao Protocolo Alfa Max!',
    description: 'Sua jornada para o máximo desempenho começa agora. Vamos conhecer as ferramentas que vão transformar seu potencial.',
  },
  {
    icon: <DumbbellIconOnboarding />,
    title: 'Treinos Kegel Guiados',
    description: 'Na aba "Treinos", você encontra exercícios específicos para controle e ereção. Siga as instruções e evolua a cada dia.',
  },
  {
    icon: <BrainIconOnboarding />,
    title: 'Reprograme Sua Mente',
    description: 'Acesse áudios terapêuticos na aba "Mente" para fortalecer a conexão corpo-mente e eliminar a ansiedade de desempenho.',
  },
  {
    icon: <ChartIconOnboarding />,
    title: 'Acompanhe Seu Progresso',
    description: 'Na aba "Progresso", veja sua evolução, consistência e conquistas. Manter a disciplina é a chave para o sucesso.',
  },
  {
    icon: <RocketIcon />,
    title: 'Tudo Pronto!',
    description: 'Você está preparado para iniciar. Lembre-se: a consistência diária é o que gera resultados extraordinários.',
  },
];

const Onboarding: React.FC<OnboardingProps> = ({ onFinish }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const isLastStep = currentStep === onboardingSteps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onFinish();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };
  
  const step = onboardingSteps[currentStep];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-5 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center flex flex-col items-center">
        <div className="mb-4">{step.icon}</div>
        <h2 className="text-xl font-bold text-text-primary mb-2">{step.title}</h2>
        <p className="text-text-secondary mb-6">{step.description}</p>
        
        <div className="flex justify-center space-x-2 mb-8">
            {onboardingSteps.map((_, index) => (
                <div key={index} className={`w-2 h-2 rounded-full transition-colors ${currentStep === index ? 'bg-brand-primary' : 'bg-gray-200'}`}></div>
            ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity"
        >
          {isLastStep ? 'Começar Agora!' : 'Próximo'}
        </button>

        {currentStep > 0 && !isLastStep && (
            <button onClick={() => setCurrentStep(prev => prev -1)} className="mt-3 text-sm text-gray-500 font-medium">
                Anterior
            </button>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
