import { colors } from '@/src/theme/colors';
import type { LetterState } from '@/src/types/game';

export type LetterTone = {
  bg: string;
  fg: string;
  border: string;
};

export type AnswerOutcome = 'correct' | 'wrong' | 'blank' | 'passed';

/** In-game wheel chip colors by letter state. */
export const letterStateTones: Record<LetterState, LetterTone> = {
  pending: {
    bg: colors.pendingSoft,
    fg: colors.inkMuted,
    border: colors.pending,
  },
  active: {
    bg: colors.activeSoft,
    fg: colors.active,
    border: colors.active,
  },
  correct: {
    bg: colors.successSoft,
    fg: colors.success,
    border: colors.success,
  },
  wrong: {
    bg: colors.dangerSoft,
    fg: colors.danger,
    border: colors.danger,
  },
  passed: {
    bg: colors.warningSoft,
    fg: colors.warning,
    border: colors.warning,
  },
};

/**
 * Results summary chip colors.
 * Blank/unanswered uses yellow so it does not wash into the orange pass tone.
 */
export const answerOutcomeTones: Record<AnswerOutcome, LetterTone> = {
  correct: letterStateTones.correct,
  wrong: letterStateTones.wrong,
  passed: letterStateTones.passed,
  blank: {
    bg: colors.blankSoft,
    fg: colors.blank,
    border: colors.blank,
  },
};
