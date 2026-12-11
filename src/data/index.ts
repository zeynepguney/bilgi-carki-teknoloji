import type { CategoryId, Question, TurkishLetter } from '@/src/types/game';
import { TURKISH_LETTERS } from '@/src/types/game';

import { derinOgrenmeQuestions } from './derinOgrenme';
import { makineOgrenmesiQuestions } from './makineOgrenmesi';
import { pythonQuestions } from './python';
import { yapayZekaQuestions } from './yapayZeka';

const BY_CATEGORY: Record<Exclude<CategoryId, 'mega-tur'>, Question[]> = {
  python: pythonQuestions,
  'makine-ogrenmesi': makineOgrenmesiQuestions,
  'derin-ogrenme': derinOgrenmeQuestions,
  'yapay-zeka': yapayZekaQuestions,
};

function pickOnePerLetter(pool: Question[]): Question[] {
  const byLetter = new Map<TurkishLetter, Question[]>();
  for (const question of pool) {
    const list = byLetter.get(question.letter) ?? [];
    list.push(question);
    byLetter.set(question.letter, list);
  }

  return TURKISH_LETTERS.map((letter) => {
    const options = byLetter.get(letter);
    if (!options || options.length === 0) {
      throw new Error(`Mega Tur için ${letter} harfinde soru yok`);
    }
    const index = Math.floor(Math.random() * options.length);
    return { ...options[index], id: `mega-${letter}-${options[index].id}` };
  });
}

export function getQuestionsForCategory(categoryId: CategoryId): Question[] {
  if (categoryId === 'mega-tur') {
    const pool = [
      ...pythonQuestions,
      ...makineOgrenmesiQuestions,
      ...derinOgrenmeQuestions,
      ...yapayZekaQuestions,
    ];
    return pickOnePerLetter(pool);
  }

  return BY_CATEGORY[categoryId].map((question) => ({ ...question }));
}

export {
  derinOgrenmeQuestions,
  makineOgrenmesiQuestions,
  pythonQuestions,
  yapayZekaQuestions,
};
