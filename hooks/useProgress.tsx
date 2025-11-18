

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ProgressData } from '../types';
import type { Tab } from '../App';

interface ProgressContextValue {
  progress: ProgressData;
  completeWorkout: (workoutId: string) => void;
  listenToAudio: (audioId: string) => void;
  toggleFavoriteWorkout: (workoutId: string) => void;
  setLastTab: (tab: Tab) => void;
  setLastSession: (session: { type: 'workout' | 'audio', id: string } | null) => void;
  clearLastSession: () => void;
  accessBonus: (bonusId: string) => void;
  updateEbookStatus: (status: 'started' | 'completed') => void;
  resetProgress: () => void;
  completeControlLevel: (level: number) => void;
  toggleFavoritePosition: (positionId: string) => void;
  completePosition: (positionId: string) => void;
  completeTouchingTechnique: (techniqueId: string) => void;
  toggleFavoriteTechnique: (techniqueId: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const initialProgressState: ProgressData = {
  completedWorkouts: {},
  listenedAudios: {},
  consistencyStreak: 0,
  lastCompletedDate: null,
  favoriteWorkouts: [],
  lastActiveTab: 'Início',
  lastSession: null,
  accessedBonuses: [],
  ebookStatus: 'not_started',
  completedControlLevels: {},
  journeyStartDate: null,
  favoritePositions: [],
  completedPositions: {},
  completedTouchingTechniques: {},
  favoriteTechniques: [],
};

const getInitialProgress = (): ProgressData => {
  try {
    const item = window.localStorage.getItem('alfaMaxProgress');
    const parsed = item ? JSON.parse(item) : {};
    return { ...initialProgressState, ...parsed };
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return initialProgressState;
  }
};

export const ProgressProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressData>(getInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem('alfaMaxProgress', JSON.stringify(progress));
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [progress]);

  const updateConsistency = useCallback(() => {
    setProgress(prev => {
      const today = new Date().toISOString().split('T')[0];
      if (prev.lastCompletedDate === today && prev.journeyStartDate) {
        return prev;
      }
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      const newStreak = prev.lastCompletedDate === yesterdayStr ? prev.consistencyStreak + 1 : 1;

      return {
        ...prev,
        journeyStartDate: prev.journeyStartDate || Date.now(),
        consistencyStreak: newStreak,
        lastCompletedDate: today,
      };
    });
  }, []);

  const completeWorkout = useCallback((workoutId: string) => {
    setProgress(prev => ({
      ...prev,
      completedWorkouts: {
        ...prev.completedWorkouts,
        [workoutId]: Date.now(),
      },
      lastSession: null, 
    }));
    updateConsistency();
  }, [updateConsistency]);
  
  const completeControlLevel = useCallback((level: number) => {
    setProgress(prev => ({
        ...prev,
        completedControlLevels: {
            ...prev.completedControlLevels,
            [level]: Date.now(),
        },
    }));
    updateConsistency();
  }, [updateConsistency]);

  const completePosition = useCallback((positionId: string) => {
    setProgress(prev => {
      if (prev.completedPositions[positionId]) return prev;
      return {
        ...prev,
        completedPositions: {
          ...prev.completedPositions,
          [positionId]: Date.now(),
        },
      };
    });
    updateConsistency();
  }, [updateConsistency]);
  
  const completeTouchingTechnique = useCallback((techniqueId: string) => {
    setProgress(prev => {
      if (prev.completedTouchingTechniques[techniqueId]) return prev;
      return {
        ...prev,
        completedTouchingTechniques: {
          ...prev.completedTouchingTechniques,
          [techniqueId]: Date.now(),
        },
      };
    });
    // This action doesn't count towards the main consistency streak
  }, []);

  const listenToAudio = useCallback((audioId: string) => {
    setProgress(prev => ({
      ...prev,
      listenedAudios: {
        ...prev.listenedAudios,
        [audioId]: Date.now(),
      },
      lastSession: null,
    }));
    updateConsistency();
  }, [updateConsistency]);
  
  const toggleFavoriteWorkout = useCallback((workoutId: string) => {
    setProgress(prev => {
      const favorites = prev.favoriteWorkouts || [];
      const isFavorited = favorites.includes(workoutId);
      const newFavorites = isFavorited
        ? favorites.filter(id => id !== workoutId)
        : [...favorites, workoutId];
      return { ...prev, favoriteWorkouts: newFavorites };
    });
  }, []);

  const toggleFavoritePosition = useCallback((positionId: string) => {
    setProgress(prev => {
      const favorites = prev.favoritePositions || [];
      const isFavorited = favorites.includes(positionId);
      const newFavorites = isFavorited
        ? favorites.filter(id => id !== positionId)
        : [...favorites, positionId];
      return { ...prev, favoritePositions: newFavorites };
    });
  }, []);
  
  const toggleFavoriteTechnique = useCallback((techniqueId: string) => {
    setProgress(prev => {
      const favorites = prev.favoriteTechniques || [];
      const isFavorited = favorites.includes(techniqueId);
      const newFavorites = isFavorited
        ? favorites.filter(id => id !== techniqueId)
        : [...favorites, techniqueId];
      return { ...prev, favoriteTechniques: newFavorites };
    });
  }, []);

  const setLastTab = useCallback((tab: Tab) => {
    setProgress(prev => ({ ...prev, lastActiveTab: tab }));
  }, []);

  const setLastSession = useCallback((session: { type: 'workout' | 'audio', id: string } | null) => {
    setProgress(prev => ({ ...prev, lastSession: session }));
  }, []);
  
  const clearLastSession = useCallback(() => {
    setProgress(prev => ({ ...prev, lastSession: null }));
  }, []);

  const accessBonus = useCallback((bonusId: string) => {
    setProgress(prev => {
      if (prev.accessedBonuses.includes(bonusId)) return prev;
      return { ...prev, accessedBonuses: [...prev.accessedBonuses, bonusId] };
    });
  }, []);

  const updateEbookStatus = useCallback((status: 'started' | 'completed') => {
    setProgress(prev => ({ ...prev, ebookStatus: status }));
  }, []);

  const resetProgress = useCallback(() => {
    try {
        window.localStorage.removeItem('alfaMaxProgress');
        setProgress(initialProgressState);
    } catch(error) {
        console.error("Error clearing localStorage", error);
    }
  }, []);

  const value: ProgressContextValue = { 
    progress, 
    completeWorkout, 
    listenToAudio, 
    toggleFavoriteWorkout, 
    setLastTab,
    setLastSession,
    clearLastSession,
    accessBonus,
    updateEbookStatus,
    resetProgress,
    completeControlLevel,
    toggleFavoritePosition,
    completePosition,
    completeTouchingTechnique,
    toggleFavoriteTechnique,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = (): ProgressContextValue => {
  const context = useContext(ProgressContext);
  if (context === null) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
