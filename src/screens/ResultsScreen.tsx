import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/src/theme/colors';
import { answerOutcomeTones } from '@/src/theme/letterTones';
import { CATEGORIES, type CategoryId } from '@/src/types/game';
import { outcomeLabel } from '@/src/utils/gameEngine';
import { getLatestResult } from '@/src/utils/resultStore';

export function ResultsScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams<{ categoryId?: string }>();
  const result = getLatestResult();

  const categoryTitle = useMemo(() => {
    const found = CATEGORIES.find((item) => item.id === categoryId);
    return found?.title ?? 'Bilgi Çarkı Teknoloji';
  }, [categoryId]);

  if (!result) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.empty}>
          <Text style={styles.title}>Sonuç bulunamadı</Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.primaryText}>Ana Menü</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>{categoryTitle}</Text>
        <Text style={styles.title}>Tur bitti!</Text>
        <Text style={styles.score}>{result.score} puan</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{result.correct}</Text>
            <Text style={styles.statLabel}>Doğru</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{result.wrong}</Text>
            <Text style={styles.statLabel}>Yanlış</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{result.blank}</Text>
            <Text style={styles.statLabel}>Boş</Text>
          </View>
        </View>

        <Text style={styles.section}>Cevap özeti</Text>
        <View style={styles.list}>
          {result.answers.map((item) => {
            const tone = answerOutcomeTones[item.outcome];
            return (
              <View key={item.letter} style={styles.row}>
                <View
                  style={[
                    styles.letterChip,
                    {
                      backgroundColor: tone.bg,
                      borderColor: tone.border,
                    },
                  ]}
                >
                  <Text style={[styles.letter, { color: tone.fg }]}>
                    {item.letter}
                  </Text>
                </View>
                <View style={styles.rowBody}>
                  <Text style={[styles.outcome, { color: tone.fg }]}>
                    {outcomeLabel(item.outcome)}
                  </Text>
                  <Text style={styles.answerLine}>
                    Doğru: {item.correctAnswer}
                  </Text>
                  {item.userAnswer ? (
                    <Text style={styles.userLine}>Sen: {item.userAnswer}</Text>
                  ) : null}
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.actions}>
          <Pressable
            style={styles.primaryButton}
            onPress={() =>
              router.replace({
                pathname: '/game',
                params: { categoryId: (categoryId as CategoryId) ?? result.categoryId },
              })
            }
          >
            <Text style={styles.primaryText}>Tekrar Oyna</Text>
          </Pressable>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.secondaryText}>Ana Menü</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    gap: 14,
    paddingBottom: 40,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
  },
  eyebrow: {
    color: colors.primary,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: colors.ink,
  },
  score: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
  },
  stats: {
    flexDirection: 'row',
    gap: 10,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.ink,
  },
  statLabel: {
    marginTop: 4,
    color: colors.inkMuted,
    fontWeight: '600',
  },
  section: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  letterChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    fontSize: 16,
    fontWeight: '900',
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  outcome: {
    fontWeight: '800',
  },
  answerLine: {
    color: colors.inkMuted,
    fontSize: 13,
  },
  userLine: {
    color: colors.ink,
    fontSize: 13,
  },
  actions: {
    gap: 10,
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  secondaryText: {
    color: colors.ink,
    fontWeight: '800',
    fontSize: 16,
  },
});
