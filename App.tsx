import React, { useState, useEffect } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import KegelScreen from './screens/KegelScreen';
import ReprogrammingScreen from './screens/ReprogrammingScreen';
import BonusScreen from './screens/BonusScreen';
import ProgressScreen from './screens/ProgressScreen';
import { ProgressProvider, useProgress } from './hooks/useProgress';
import Onboarding from './components/Onboarding';
import ContinueModal from './components/ContinueModal';

export type Tab = 'Início' | 'Treinos' | 'Mente' | 'Bônus' | 'Progresso';

const AppContent: React.FC = () => {
  const { progress, clearLastSession, setLastSession } = useProgress();
  const [activeTab, setActiveTab] = useState<Tab>(progress.lastActiveTab || 'Início');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showContinueModal, setShowContinueModal] = useState(false);
  const [exerciseToStart, setExerciseToStart] = useState<string | null>(null);

  useEffect(() => {
    const onboardingCompleted = localStorage.getItem('alfaMaxOnboardingCompleted');
    if (onboardingCompleted !== 'true') {
      setShowOnboarding(true);
    } else if (progress.lastSession) {
        setShowContinueModal(true);
    }
  }, [progress.lastSession]);
  

  const handleFinishOnboarding = () => {
    localStorage.setItem('alfaMaxOnboardingCompleted', 'true');
    setShowOnboarding(false);
  };

  const handleContinueSession = () => {
    if (progress.lastSession) {
        if (progress.lastSession.type === 'workout') {
            setExerciseToStart(progress.lastSession.id);
            setActiveTab('Treinos');
        } else if (progress.lastSession.type === 'audio') {
            // Logic to auto-play audio can be added here
            setActiveTab('Mente');
        }
    }
    setShowContinueModal(false);
    // The session will be cleared on completion, but not on continue
  };

  const handleDismissContinue = () => {
      clearLastSession();
      setShowContinueModal(false);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'Início':
        return <HomeScreen setActiveTab={setActiveTab} />;
      case 'Treinos':
        return <KegelScreen startExerciseId={exerciseToStart} clearStartExercise={() => setExerciseToStart(null)} />;
      case 'Mente':
        return <ReprogrammingScreen />;
      case 'Bônus':
        return <BonusScreen />;
      case 'Progresso':
        return <ProgressScreen />;
      default:
        return <HomeScreen setActiveTab={setActiveTab} />;
    }
  };

  // When closing the app (or navigating away), save the current session if one is active.
  // This is a simplified simulation using beforeunload for web.
  useEffect(() => {
      const handleBeforeUnload = (e: BeforeUnloadEvent) => {
          // This part is tricky without a real active session state from the workout component itself.
          // The current logic saves the session when it starts, which works well.
      };
      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [setLastSession]);


  return (
    <>
      {showOnboarding && <Onboarding onFinish={handleFinishOnboarding} />}
      
      {showContinueModal && progress.lastSession && (
          <ContinueModal
              session={progress.lastSession}
              onContinue={handleContinueSession}
              onDismiss={handleDismissContinue}
          />
      )}
      <div className="max-w-md mx-auto min-h-screen bg-background font-sans shadow-2xl flex flex-col">
        <main className="flex-grow p-5 pb-24">
            {renderScreen()}
        </main>
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </>
  );
};


const App: React.FC = () => {
    return (
        <ProgressProvider>
            <AppContent />
        </ProgressProvider>
    )
}

export default App;