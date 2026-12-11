export type CategoryId =
  | 'python'
  | 'makine-ogrenmesi'
  | 'derin-ogrenme'
  | 'yapay-zeka'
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
    outcome: 'correct' | 'wrong' | 'blank' | 'passed';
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
    id: 'python',
    title: 'Python',
    subtitle: 'Dil, sözdizim ve ekosistem',
    accent: '#1D4ED8',
  },
  {
    id: 'makine-ogrenmesi',
    title: 'Makine Öğrenmesi',
    subtitle: 'Modeller, metrikler, veri',
    accent: '#0F766E',
  },
  {
    id: 'derin-ogrenme',
    title: 'Derin Öğrenme',
    subtitle: 'Sinir ağları ve mimariler',
    accent: '#B45309',
  },
  {
    id: 'yapay-zeka',
    title: 'Yapay Zeka',
    subtitle: 'Ajanlar, dil ve üretim',
    accent: '#0369A1',
  },
  {
    id: 'mega-tur',
    title: 'Mega Tur',
    subtitle: 'Python, ML, DL ve YZ karışık',
    accent: '#BE123C',
  },
];
