
export enum Category {
  WORK = 'WORK',
  FOCUS = 'FOCUS',
  REST = 'REST',
  DISTRACTION = 'DISTRACTION',
  SOCIAL = 'SOCIAL',
  HEALTH = 'HEALTH',
  LEARNING = 'LEARNING',
  SLEEP = 'SLEEP'
}

export interface DayEvent {
  id: string;
  title: string;
  category: Category;
  startTime: number; // Hours from 0-24 (e.g. 14.5 is 2:30 PM)
  duration: number; // In hours
  notes?: string;
  emotionalCharge?: 'draining' | 'neutral' | 'energizing';
}

export interface DailyInsight {
  summary: string;
  topEnergyGiver: string;
  topEnergyDrainer: string;
  suggestion: string;
}

export interface AppState {
  events: DayEvent[];
  isOnboarded: boolean;
  viewDate: string; // ISO String
}
