import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/src/theme/colors';
import type { CategoryMeta } from '@/src/types/game';

interface CategoryCardProps {
  category: CategoryMeta;
  highScore?: number;
  onPress: () => void;
}

export function CategoryCard({
  category,
  highScore = 0,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.accent, { backgroundColor: category.accent }]} />
      <View style={styles.body}>
        <Text style={styles.title}>{category.title}</Text>
        <Text style={styles.subtitle}>{category.subtitle}</Text>
        <Text style={styles.score}>
          En yüksek: {highScore > 0 ? highScore : '—'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  accent: {
    width: 8,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
  },
  subtitle: {
    fontSize: 13,
    color: colors.inkMuted,
  },
  score: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
});
