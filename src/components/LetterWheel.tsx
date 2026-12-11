import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/src/theme/colors';
import type { LetterSlot, LetterState } from '@/src/types/game';

const STATE_STYLES: Record<
  LetterState,
  { bg: string; fg: string; border: string }
> = {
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

interface LetterWheelProps {
  slots: LetterSlot[];
}

export function LetterWheel({ slots }: LetterWheelProps) {
  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {slots.map((slot) => {
          const tone = STATE_STYLES[slot.state];
          return (
            <View
              key={slot.letter}
              style={[
                styles.chip,
                {
                  backgroundColor: tone.bg,
                  borderColor: tone.border,
                },
              ]}
            >
              <Text style={[styles.letter, { color: tone.fg }]}>
                {slot.letter}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginVertical: 8,
  },
  row: {
    gap: 8,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  chip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    fontSize: 16,
    fontWeight: '800',
  },
});
