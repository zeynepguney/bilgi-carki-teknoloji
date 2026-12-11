import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnswerInput } from '@/src/components/AnswerInput';
import { LetterWheel } from '@/src/components/LetterWheel';
import { TimerBar } from '@/src/components/TimerBar';
import { getQuestionsForCategory } from '@/src/data';
import { colors } from '@/src/theme/colors';
import {
  CATEGORIES,
  GAME_DURATION_SECONDS,
  type CategoryId,
  type LetterSlot,
} from '@/src/types/game';
import {
  applyAnswer,
  buildResultSummary,
  countScore,
  createLetterSlots,
} from '@/src/utils/gameEngine';
import { saveHighScore } from '@/src/utils/highScores';
import { setLatestResult } from '@/src/utils/resultStore';

function isCategoryId(value: string | undefined): value is CategoryId {
  return CATEGORIES.some((category) => category.id === value);
}

export function GameScreen() {
  const router = useRouter();
  const { categoryId: rawCategoryId } = useLocalSearchParams<{
    categoryId?: string;
  }>();

  const categoryId: CategoryId = isCategoryId(rawCategoryId)
    ? rawCategoryId
    : 'genel-kultur';

  const category = CATEGORIES.find((item) => item.id === categoryId)!;

  const initialSlots = useMemo(
    () => createLetterSlots(getQuestionsForCategory(categoryId)),
    [categoryId],
  );

  const [slots, setSlots] = useState<LetterSlot[]>(initialSlots);
  const [activeIndex, setActiveIndex] = useState(0);
  const [input, setInput] = useState('');
  const [remaining, setRemaining] = useState(GAME_DURATION_SECONDS);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: 'correct' | 'wrong' | 'passed';
    note?: string;
  } | null>(null);

  const finishedRef = useRef(false);
  const slotsRef = useRef(slots);
  const remainingRef = useRef(remaining);

  useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  useEffect(() => {
    remainingRef.current = remaining;
  }, [remaining]);

  const finishGame = async (finalSlots: LetterSlot[]) => {
    if (finishedRef.current) {
      return;
    }
    finishedRef.current = true;

    const elapsed = GAME_DURATION_SECONDS - remainingRef.current;
    const summary = buildResultSummary({
      categoryId,
      slots: finalSlots,
      elapsedSeconds: Math.max(0, elapsed),
    });

    setLatestResult(summary);
    await saveHighScore(categoryId, summary.score);
    router.replace({
      pathname: '/results',
      params: { categoryId },
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          void finishGame(slotsRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  const activeSlot = slots[activeIndex];
  const score = countScore(slots);

  const handleAction = (action: 'submit' | 'pass') => {
    if (locked || finishedRef.current || !activeSlot) {
      return;
    }

    const result = applyAnswer({
      slots,
      activeIndex,
      action,
      userInput: input,
    });

    setLocked(true);
    setFeedback({
      kind: result.feedback ?? 'passed',
      note: result.factNote,
    });
    setSlots(result.slots);
    setInput('');

    setTimeout(() => {
      setFeedback(null);
      setLocked(false);

      if (result.finished) {
        void finishGame(result.slots);
        return;
      }

      const advanced = result.slots.map((slot, index) =>
        index === result.activeIndex
          ? { ...slot, state: 'active' as const }
          : slot,
      );
      setActiveIndex(result.activeIndex);
      setSlots(advanced);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.category}>{category.title}</Text>
              <Text style={styles.score}>Skor: {score}</Text>
            </View>
            <View style={styles.timerBox}>
              <TimerBar remainingSeconds={remaining} />
            </View>
          </View>

          <LetterWheel slots={slots} />

          <View style={styles.questionCard}>
            <Text style={styles.letterBadge}>{activeSlot?.letter}</Text>
            <Text style={styles.prompt}>{activeSlot?.question.prompt}</Text>
          </View>

          {feedback ? (
            <View
              style={[
                styles.feedback,
                feedback.kind === 'correct' && styles.feedbackCorrect,
                feedback.kind === 'wrong' && styles.feedbackWrong,
                feedback.kind === 'passed' && styles.feedbackPassed,
              ]}
            >
              <Text style={styles.feedbackTitle}>
                {feedback.kind === 'correct'
                  ? 'Doğru!'
                  : feedback.kind === 'wrong'
                    ? 'Yanlış'
                    : 'Pas'}
              </Text>
              {feedback.kind !== 'passed' ? (
                <Text style={styles.feedbackAnswer}>
                  Doğru cevap: {activeSlot?.question.answer}
                </Text>
              ) : null}
              {feedback.note ? (
                <Text style={styles.factNote}>{feedback.note}</Text>
              ) : null}
            </View>
          ) : (
            <AnswerInput
              value={input}
              onChangeText={setInput}
              onSubmit={() => handleAction('submit')}
              onPass={() => handleAction('pass')}
              disabled={locked}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
    paddingBottom: 40,
  },
  topRow: {
    gap: 12,
  },
  category: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.ink,
  },
  score: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  timerBox: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  questionCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  letterBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.activeSoft,
    color: colors.active,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontWeight: '900',
    fontSize: 16,
  },
  prompt: {
    fontSize: 18,
    lineHeight: 26,
    color: colors.ink,
    fontWeight: '600',
  },
  feedback: {
    borderRadius: 16,
    padding: 16,
    gap: 6,
    borderWidth: 1,
  },
  feedbackCorrect: {
    backgroundColor: colors.successSoft,
    borderColor: colors.success,
  },
  feedbackWrong: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger,
  },
  feedbackPassed: {
    backgroundColor: colors.warningSoft,
    borderColor: colors.warning,
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.ink,
  },
  feedbackAnswer: {
    fontSize: 15,
    color: colors.ink,
    fontWeight: '600',
  },
  factNote: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.inkMuted,
  },
});
