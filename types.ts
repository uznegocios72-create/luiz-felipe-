
// Fix: Import ElementType to resolve 'Cannot find namespace React' error.
import type { ElementType } from 'react';
import type { Tab } from './App';

export interface KegelExercise {
  id: string;
  name: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  description: string;
  sets: number;
  reps: number;
  holdTime: number; // seconds
  restTime: number; // seconds
  gifPlaceholder: string; // just a color for now
  tips?: string[];
}

export interface KegelWorkout {
  type: 'controle' | 'erecao';
  title: string;
  description:string;
  exercises: KegelExercise[];
}

export interface AudioTrack {
  id: string;
  title: string;
  category: string;
  duration: number; // in minutes
  description: string;
  meditationContent?: string[];
}

export interface BonusItem {
  id: string;
  title: string;
  description: string;
  icon: ElementType;
}

// New Types for the Ejaculation Control Module
export interface ControlExercise {
  name: string;
  holdTime: number;
  restTime: number;
  reps: number;
  description: string;
  tip: string;
  breathingCue?: string;
}

export interface ControlLevel {
  level: number;
  title: string;
  description: string;
  exercises: ControlExercise[];
  miniLesson: {
    title: string;
    content: string;
  };
}

export interface StrategicPosition {
  id: string;
  name: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  description: string;
  benefits: string[];
  imagePlaceholder: string; // Color or URL
  instructions: string;
  controlTips: string;
  breathing: string;
  rhythm: string;
}

// New Types for the Touching Techniques Module
export interface TouchingTechniquePracticeStep {
  duration: number;
  instruction: string;
}

export interface TouchingTechnique {
  id: string;
  name: string;
  description: string;
  icon: ElementType;
  practiceSteps: TouchingTechniquePracticeStep[];
  checklist: string[];
}


export interface ProgressData {
  completedWorkouts: Record<string, number>; // { [workoutId]: timestamp }
  listenedAudios: Record<string, number>; // { [audioId]: timestamp }
  consistencyStreak: number;
  lastCompletedDate: string | null;
  favoriteWorkouts: string[];
  lastActiveTab: Tab;
  lastSession: { type: 'workout' | 'audio', id: string } | null;
  accessedBonuses: string[];
  ebookStatus: 'not_started' | 'started' | 'completed';
  completedControlLevels: Record<number, number>; // { [levelNumber]: timestamp }
  journeyStartDate: number | null;
  favoritePositions: string[];
  completedPositions: Record<string, number>;
  completedTouchingTechniques: Record<string, number>;
  favoriteTechniques: string[];
}
