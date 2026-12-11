import type { CategoryId, Question, TurkishLetter } from '@/src/types/game';
import { TURKISH_LETTERS } from '@/src/types/game';

import { genelKulturQuestions } from './genelKultur';
import { sporQuestions } from './spor';
import { tarihQuestions } from './tarih';
import { yapayZekaQuestions } from './yapayZeka';

const BY_CATEGORY: Record<Exclude<CategoryId, 'mega-tur'>, Question[]> = {
  tarih: tarihQuestions,
  'yapay-zeka': yapayZekaQuestions,
  spor: sporQuestions,
  'genel-kultur': genelKulturQuestions,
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
      ...tarihQuestions,
      ...yapayZekaQuestions,
      ...sporQuestions,
      ...genelKulturQuestions,
    ];
    return pickOnePerLetter(pool);
  }

  return BY_CATEGORY[categoryId].map((question) => ({ ...question }));
}

export {
  genelKulturQuestions,
  sporQuestions,
  tarihQuestions,
  yapayZekaQuestions,
};
