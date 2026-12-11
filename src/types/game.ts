export type CategoryId =
  | 'tarih'
  | 'yapay-zeka'
  | 'spor'
  | 'genel-kultur'
  | 'mega-tur';

export type LetterState =
  | 'pending'
  | 'active'
  | 'correct'
  | 'wrong'
  | 'passed';

export type TurkishLetter =
  | 'A'
  | 'B'
  | 'C'
  | 'Ç'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'İ'
  | 'K'
  | 'L'
  | 'M'
  | 'N'
  | 'O'
  | 'Ö'
  | 'P'
  | 'R'
  | 'S'
  | 'Ş'
  | 'T'
  | 'U'
  | 'Ü'
  | 'V'
  | 'Y'
  | 'Z';

export interface Question {
  id: string;
  letter: TurkishLetter;
  category: CategoryId;
  prompt: string;
  answer: string;
  alternatives?: string[];
  factNote?: string;
}

export interface LetterSlot {
  letter: TurkishLetter;
  state: LetterState;
  question: Question;
  userAnswer?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  subtitle: string;
  accent: string;
}

export interface HighScores {
  [categoryId: string]: number;
}

export interface GameResultSummary {
  categoryId: CategoryId;
  score: number;
  correct: number;
  wrong: number;
  blank: number;
  elapsedSeconds: number;
  answers: Array<{
    letter: TurkishLetter;
    prompt: string;
    correctAnswer: string;
    userAnswer?: string;
    outcome: 'correct' | 'wrong' | 'blank';
  }>;
}

export const TURKISH_LETTERS: TurkishLetter[] = [
  'A',
  'B',
  'C',
  'Ç',
  'D',
  'E',
  'F',
  'G',
  'H',
  'İ',
  'K',
  'L',
  'M',
  'N',
  'O',
  'Ö',
  'P',
  'R',
  'S',
  'Ş',
  'T',
  'U',
  'Ü',
  'V',
  'Y',
  'Z',
];

export const GAME_DURATION_SECONDS = 150;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'tarih',
    title: 'Tarih',
    subtitle: 'Osmanlı’dan Cumhuriyet’e',
    accent: '#B45309',
  },
  {
    id: 'yapay-zeka',
    title: 'Yapay Zeka',
    subtitle: 'Algoritmalar ve veri',
    accent: '#0369A1',
  },
  {
    id: 'spor',
    title: 'Spor',
    subtitle: 'Sahadan olimpiyata',
    accent: '#15803D',
  },
  {
    id: 'genel-kultur',
    title: 'Genel Kültür',
    subtitle: 'Bilgi dağarcığı turu',
    accent: '#7C3AED',
  },
  {
    id: 'mega-tur',
    title: 'Mega Tur',
    subtitle: 'Karışık kategoriler',
    accent: '#BE123C',
  },
];
