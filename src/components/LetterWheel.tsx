import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { letterStateTones } from '@/src/theme/letterTones';
import type { LetterSlot } from '@/src/types/game';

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
          const tone = letterStateTones[slot.state];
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
