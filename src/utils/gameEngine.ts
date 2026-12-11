import type {
  CategoryId,
  GameResultSummary,
  LetterSlot,
  LetterState,
  Question,
  TurkishLetter,
} from '@/src/types/game';
import { matchesAnswer } from '@/src/utils/answerMatcher';

export function createLetterSlots(questions: Question[]): LetterSlot[] {
  return questions.map((question, index) => ({
    letter: question.letter,
    state: (index === 0 ? 'active' : 'pending') as LetterState,
    question,
  }));
}

function isResolvedState(state: LetterState): boolean {
  return state === 'correct' || state === 'wrong';
}

export function countScore(slots: LetterSlot[]): number {
  return slots.filter((slot) => slot.state === 'correct').length;
}

export function findNextIndex(
  slots: LetterSlot[],
  fromIndex: number,
  preferPassedOnly: boolean,
): number | null {
  const total = slots.length;
  for (let step = 1; step <= total; step += 1) {
    const index = (fromIndex + step) % total;
    const state = slots[index].state;
    if (preferPassedOnly) {
      if (state === 'passed') {
        return index;
      }
    } else if (state === 'pending' || state === 'passed') {
      return index;
    }
  }
  return null;
}

export function hasPending(slots: LetterSlot[]): boolean {
  return slots.some((slot) => slot.state === 'pending');
}

export function hasPassed(slots: LetterSlot[]): boolean {
  return slots.some((slot) => slot.state === 'passed');
}

export function isRoundComplete(slots: LetterSlot[]): boolean {
  return slots.every((slot) => isResolvedState(slot.state));
}

export type AnswerAction = 'submit' | 'pass';

export interface AdvanceResult {
  slots: LetterSlot[];
  feedback: 'correct' | 'wrong' | 'passed' | null;
  finished: boolean;
  activeIndex: number;
  factNote?: string;
}

export function applyAnswer(params: {
  slots: LetterSlot[];
  activeIndex: number;
  action: AnswerAction;
  userInput: string;
}): AdvanceResult {
  const { action, userInput } = params;
  const slots = params.slots.map((slot) => ({ ...slot }));
  const current = slots[params.activeIndex];

  let feedback: AdvanceResult['feedback'] = null;
  let factNote: string | undefined;

  if (action === 'pass') {
    current.state = 'passed';
    current.userAnswer = undefined;
    feedback = 'passed';
  } else {
    const ok = matchesAnswer(
      userInput,
      current.question.answer,
      current.question.alternatives ?? [],
    );
    current.userAnswer = userInput.trim();
    if (ok) {
      current.state = 'correct';
      feedback = 'correct';
      factNote = current.question.factNote;
    } else {
      current.state = 'wrong';
      feedback = 'wrong';
      factNote = current.question.factNote;
    }
  }

  const preferPassedOnly = !hasPending(slots);
  const nextIndex = findNextIndex(slots, params.activeIndex, preferPassedOnly);

  if (nextIndex === null || isRoundComplete(slots)) {
    return {
      slots,
      feedback,
      finished: true,
      activeIndex: params.activeIndex,
      factNote,
    };
  }

  return {
    slots,
    feedback,
    finished: false,
    activeIndex: nextIndex,
    factNote,
  };
}

export function buildResultSummary(params: {
  categoryId: CategoryId;
  slots: LetterSlot[];
  elapsedSeconds: number;
}): GameResultSummary {
  const answers = params.slots.map((slot) => {
    let outcome: GameResultSummary['answers'][number]['outcome'];
    if (slot.state === 'correct') {
      outcome = 'correct';
    } else if (slot.state === 'wrong') {
      outcome = 'wrong';
    } else if (slot.state === 'passed') {
      outcome = 'passed';
    } else {
      outcome = 'blank';
    }

    return {
      letter: slot.letter as TurkishLetter,
      prompt: slot.question.prompt,
      correctAnswer: slot.question.answer,
      userAnswer: slot.userAnswer,
      outcome,
    };
  });

  const correct = answers.filter((item) => item.outcome === 'correct').length;
  const wrong = answers.filter((item) => item.outcome === 'wrong').length;
  const blank = answers.filter(
    (item) => item.outcome === 'blank' || item.outcome === 'passed',
  ).length;

  return {
    categoryId: params.categoryId,
    score: correct,
    correct,
    wrong,
    blank,
    elapsedSeconds: params.elapsedSeconds,
    answers,
  };
}

export function outcomeLabel(
  outcome: GameResultSummary['answers'][number]['outcome'],
): string {
  switch (outcome) {
    case 'correct':
      return 'Doğru';
    case 'wrong':
      return 'Yanlış';
    case 'passed':
      return 'Pas';
    default:
      return 'Boş';
  }
}
