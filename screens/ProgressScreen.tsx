import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useProgress } from '../hooks/useProgress';
import Card from '../components/Card';
import Calendar from '../components/Calendar';
import { SettingsIcon } from '../components/icons/SettingsIcon';
import SettingsModal from '../components/SettingsModal';

const getMedal = (streak: number) => {
    if (streak >= 30) return { name: 'Alfa Consistente', emoji: '👑' };
    if (streak >= 7) return { name: 'Disciplinado', emoji: '🔥' };
    return { name: 'Iniciante', emoji: '💪' };
}

const ProgressScreen: React.FC = () => {
  const { progress, resetProgress } = useProgress();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const totalWorkouts = Object.keys(progress.completedWorkouts).length;
  const medal = getMedal(progress.consistencyStreak);

  const completedTimestamps = Object.values(progress.completedWorkouts);

  const generateWeeklyData = (completedWorkouts: Record<string, number>) => {
    const weeklyCounts = [
        { name: 'Seg', treinos: 0 },
        { name: 'Ter', treinos: 0 },
        { name: 'Qua', treinos: 0 },
        { name: 'Qui', treinos: 0 },
        { name: 'Sex', treinos: 0 },
        { name: 'Sáb', treinos: 0 },
        { name: 'Dom', treinos: 0 },
    ];

    const today = new Date();
    const dayOfWeek = today.getDay(); // Sunday: 0, Monday: 1, ..., Saturday: 6
    
    const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - diff);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);

    Object.values(completedWorkouts).forEach(timestamp => {
        const completionDate = new Date(timestamp);
        if (completionDate >= startOfWeek && completionDate < endOfWeek) {
            let dayIndex = completionDate.getDay();
            dayIndex = dayIndex === 0 ? 6 : dayIndex - 1; // Monday: 0, ..., Sunday: 6
            
            weeklyCounts[dayIndex].treinos += 1;
        }
    });

    return weeklyCounts;
  };

  const getMonthlyEvolutionReport = (completedWorkouts: Record<string, number>) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    let thisMonthCount = 0;
    let lastMonthCount = 0;

    Object.values(completedWorkouts).forEach(timestamp => {
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = date.getMonth();

        if (year === currentYear && month === currentMonth) {
            thisMonthCount++;
        } else if (
            (currentMonth === 0 && year === currentYear - 1 && month === 11) ||
            (year === currentYear && month === currentMonth - 1)
        ) {
            lastMonthCount++;
        }
    });

    if (thisMonthCount === 0 && lastMonthCount === 0) {
        return "Comece a treinar para ver sua evolução mensal aqui.";
    }

    if (thisMonthCount > 0 && lastMonthCount === 0) {
        return "Você começou forte este mês! Continue assim para construir uma base sólida.";
    }

    const evolution = Math.round(((thisMonthCount - lastMonthCount) / lastMonthCount) * 100);

    if (evolution >= 0) {
        return `Você evoluiu <span class="font-bold text-brand-primary">${evolution}%</span> no último mês. Continue com a consistência para resultados ainda maiores.`;
    } else {
        return `Sua atividade diminuiu <span class="font-bold text-red-500">${Math.abs(evolution)}%</span> no último mês. Vamos retomar o ritmo!`;
    }
  };

  const weeklyData = generateWeeklyData(progress.completedWorkouts);
  const evolutionReport = getMonthlyEvolutionReport(progress.completedWorkouts);

  return (
    <>
      {isSettingsOpen && <SettingsModal onClose={() => setIsSettingsOpen(false)} onReset={resetProgress} />}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-text-primary">Meu Progresso</h1>
          <button onClick={() => setIsSettingsOpen(true)} className="p-2 text-gray-500 hover:text-brand-primary">
            <SettingsIcon />
          </button>
        </div>

        <Card>
          <h2 className="font-bold text-text-primary mb-4">Calendário de Treinos</h2>
          <Calendar completedTimestamps={completedTimestamps} />
        </Card>

        <Card>
          <h2 className="font-bold text-text-primary mb-4">Evolução Semanal</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="treinos" fill="url(#colorGradient)" />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF3131" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#FF914D" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center">
              <p className="text-3xl font-bold bg-clip-text text-transparent bg-brand-gradient">{progress.consistencyStreak}</p>
              <p className="text-sm text-text-secondary">Dias Seguidos</p>
          </Card>
          <Card className="text-center">
              <p className="text-3xl font-bold bg-clip-text text-transparent bg-brand-gradient">{totalWorkouts}</p>
              <p className="text-sm text-text-secondary">Treinos Totais</p>
          </Card>
        </div>

        <Card className="text-center">
            <p className="text-4xl">{medal.emoji}</p>
            <h3 className="font-bold text-text-primary mt-2">Medalha: {medal.name}</h3>
        </Card>

        <Card>
          <h3 className="font-bold text-text-primary">Relatório Automático</h3>
          <p className="text-text-secondary mt-1" dangerouslySetInnerHTML={{ __html: evolutionReport }}></p>
        </Card>
      </div>
    </>
  );
};

export default ProgressScreen;