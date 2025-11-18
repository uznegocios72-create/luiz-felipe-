import React from 'react';
import ProgressBar from '../components/ProgressBar';
import Card from '../components/Card';
import { useProgress } from '../hooks/useProgress';
import type { Tab } from '../App';
import { AUDIO_TRACKS } from '../constants';

interface HomeScreenProps {
    setActiveTab: (tab: Tab) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setActiveTab }) => {
    const { progress } = useProgress();

    // --- Activity-based progress calculation ---
    const WEEKLY_GOAL = 7; // Target workouts per week
    const MONTHLY_GOAL = 30; // Target workouts per month
    
    const getThisWeeksWorkoutCount = () => {
        const today = new Date();
        const dayOfWeek = today.getDay(); // Sunday: 0, Monday: 1
        const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Monday is the first day
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - diff);
        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 7);

        return Object.values(progress.completedWorkouts).filter(timestamp => {
            const completionDate = new Date(timestamp);
            return completionDate >= startOfWeek && completionDate < endOfWeek;
        }).length;
    };

    const getThisMonthsWorkoutCount = () => {
        const today = new Date();
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        endOfMonth.setHours(23, 59, 59, 999);

        return Object.values(progress.completedWorkouts).filter(timestamp => {
            const completionDate = new Date(timestamp);
            return completionDate >= startOfMonth && completionDate <= endOfMonth;
        }).length;
    };

    const workoutsThisWeek = getThisWeeksWorkoutCount();
    const workoutsThisMonth = getThisMonthsWorkoutCount();

    const weeklyProgress = Math.min(Math.round((workoutsThisWeek / WEEKLY_GOAL) * 100), 100);
    const monthlyProgress = Math.min(Math.round((workoutsThisMonth / MONTHLY_GOAL) * 100), 100);
    
    const todayStr = new Date().toISOString().split('T')[0];
    const completedWorkoutsToday = Object.values(progress.completedWorkouts).filter(ts => {
        return new Date(ts).toISOString().split('T')[0] === todayStr;
    }).length;

    const getRecommendedAudio = () => {
        const listenedIds = Object.keys(progress.listenedAudios);
        const firstUnlistened = AUDIO_TRACKS.find(track => !listenedIds.includes(track.id));
        return firstUnlistened ? firstUnlistened.category : 'Concluído';
    };

    const recommendedAudio = getRecommendedAudio();
  
    return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Olá, Guerreiro!</h1>
        <p className="text-text-secondary">Pronto para dominar seu potencial hoje?</p>
      </div>

      <button onClick={() => setActiveTab('Treinos')} className="w-full text-white font-bold py-3 px-4 rounded-lg bg-brand-gradient shadow-lg hover:opacity-90 transition-opacity">
        Iniciar Treino de Hoje
      </button>

      <div className="space-y-4">
        <ProgressBar progress={weeklyProgress} label="Progresso Semanal" />
        <ProgressBar progress={monthlyProgress} label="Progresso Mensal" />
      </div>

      <div className="grid grid-cols-2 gap-4 text-center">
        <Card>
          <h3 className="font-bold text-text-primary">{completedWorkoutsToday}</h3>
          <p className="text-sm text-text-secondary">Treinos Hoje</p>
        </Card>
        <Card>
            <h3 className="font-bold text-text-primary">{recommendedAudio}</h3>
            <p className="text-sm text-text-secondary">Áudio do Dia</p>
        </Card>
        <Card>
          <h3 className="font-bold text-text-primary">{workoutsThisWeek}</h3>
          <p className="text-sm text-text-secondary">Treinos na Semana</p>
        </Card>
        <Card>
          <h3 className="font-bold text-text-primary">{progress.consistencyStreak} dias</h3>
          <p className="text-sm text-text-secondary">Consistência</p>
        </Card>
      </div>
    </div>
  );
};

export default HomeScreen;