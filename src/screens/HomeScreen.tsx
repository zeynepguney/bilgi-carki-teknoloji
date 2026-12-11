import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/src/components/CategoryCard';
import { colors } from '@/src/theme/colors';
import { CATEGORIES, type HighScores } from '@/src/types/game';
import { loadHighScores } from '@/src/utils/highScores';

export function HomeScreen() {
  const router = useRouter();
  const [highScores, setHighScores] = useState<HighScores>({});

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadHighScores().then((scores) => {
        if (active) {
          setHighScores(scores);
        }
      });
      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>Yazılım ve yapay zeka turu</Text>
          <Text style={styles.title}>Bilgi Çarkı Teknoloji</Text>
          <Text style={styles.lead}>
            Harf harf ilerle, 150 saniyede mümkün olduğunca çok doğru yakala.
            Pas dediklerin tur sonunda tekrar gelir.
          </Text>
        </View>

        <Text style={styles.section}>Kategoriler</Text>
        <View style={styles.list}>
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              highScore={highScores[category.id]}
              onPress={() =>
                router.push({
                  pathname: '/game',
                  params: { categoryId: category.id },
                })
              }
            />
          ))}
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
    paddingBottom: 40,
    gap: 16,
  },
  hero: {
    backgroundColor: colors.primarySoft,
    borderRadius: 24,
    padding: 22,
    gap: 8,
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  eyebrow: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: colors.ink,
  },
  lead: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkMuted,
  },
  section: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    marginTop: 4,
  },
  list: {
    gap: 12,
  },
});
