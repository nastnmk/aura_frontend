export interface User {
  name: string;
  login?: string;
  email?: string;
  password?: string; 
  isOnboarded: boolean;
}

export enum EmotionType {
  Happy = 'HAPPY',
  Calm = 'CALM',
  Anxious = 'ANXIOUS',
  Sad = 'SAD',
  Angry = 'ANGRY',
  Tired = 'TIRED'
}

export interface DiaryEntry {
  id: string;
  date: Date;
  type: 'mood' | 'cbt';
  

  moodScore?: number;
  

  trigger?: string;
  automaticThought?: string;
  argumentsFor?: string[];
  argumentsAgainst?: string[];
  sensations?: string;
  behavior?: string;
  
  context?: string[]; 
  emotion?: EmotionType;
  distortion?: string;
  reframe?: string;
}

export type Screen = 'onboarding' | 'home' | 'mood-flow' | 'diary-flow' | 'calendar' | 'profile' | 'settings';