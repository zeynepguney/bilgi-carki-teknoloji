import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/src/theme/colors';
import { GAME_DURATION_SECONDS } from '@/src/types/game';

interface TimerBarProps {
  remainingSeconds: number;
}

function formatTime(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function TimerBar({ remainingSeconds }: TimerBarProps) {
  const ratio = Math.max(0, remainingSeconds / GAME_DURATION_SECONDS);
  const urgent = remainingSeconds <= 20;

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.label}>Süre</Text>
        <Text style={[styles.time, urgent && styles.urgent]}>
          {formatTime(remainingSeconds)}
        </Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${ratio * 100}%`,
              backgroundColor: urgent ? colors.danger : colors.primary,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: colors.inkMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  time: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  urgent: {
    color: colors.danger,
  },
  track: {
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});
