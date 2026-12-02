export interface RuleCard {
  id: number;
  title: string;
  subtitle: string;
  accentColorName: string;
  hex: string;
  glowHex: string;
  iconName: string;
  category: 'Core Rules' | 'Movement & Combat' | 'Bonuses & Special' | 'Match Settings';
  shortDesc: string;
  fullDesc: string;
  tacticalTip: string;
  antiLeaderMechanic: string;
  highlightDetails: {
    ruleNumber: string;
    keyMetric: string;
    impactLevel: 'Extreme' | 'High' | 'Tactical' | 'Psychological';
    unlockCondition: string;
  };
  faqs?: {
    question: string;
    answer: string;
  }[];
}

export interface PlayerState {
  id: number;
  name: string;
  colorName: string;
  hex: string;
  tokensHome: number;
  tokensActive: number;
  tokensBase: number;
  progressPercent: number;
  isLeader: boolean;
  score: number;
  isAI: boolean;
  avatar: string;
  statusMessage?: string;
  emoji?: string;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export interface TutorialSlide {
  number: number;
  section?: 'walkthrough' | 'rules';
  badge?: string;
  title: string;
  content: string;
  bullets?: string[];
  example: string;
}

export type BackgroundMode = 'flaming-dice' | 'neon-glow' | 'monochrome-cursor-reveal' | 'dark-minimal';
export type CursorMode = 'neon-die' | 'neon-trail' | 'off';
