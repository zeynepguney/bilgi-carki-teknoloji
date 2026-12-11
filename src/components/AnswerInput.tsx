import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { colors } from '@/src/theme/colors';

interface AnswerInputProps {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
  onPass: () => void;
  disabled?: boolean;
}

export function AnswerInput({
  value,
  onChangeText,
  onSubmit,
  onPass,
  disabled = false,
}: AnswerInputProps) {
  return (
    <View style={styles.wrap}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Cevabınızı yazın"
        placeholderTextColor={colors.inkMuted}
        autoCapitalize="sentences"
        autoCorrect={false}
        editable={!disabled}
        onSubmitEditing={onSubmit}
        returnKeyType="done"
        style={styles.input}
      />
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          disabled={disabled}
          onPress={onPass}
          style={({ pressed }) => [
            styles.button,
            styles.pass,
            (pressed || disabled) && styles.pressed,
          ]}
        >
          <Text style={styles.passText}>Pas</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={disabled || value.trim().length === 0}
          onPress={onSubmit}
          style={({ pressed }) => [
            styles.button,
            styles.submit,
            (pressed || disabled || value.trim().length === 0) && styles.pressed,
          ]}
        >
          <Text style={styles.submitText}>Cevapla</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 12,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 17,
    color: colors.ink,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  pass: {
    backgroundColor: colors.warningSoft,
    borderWidth: 1.5,
    borderColor: colors.warning,
  },
  submit: {
    backgroundColor: colors.primary,
  },
  passText: {
    color: colors.warning,
    fontWeight: '800',
    fontSize: 16,
  },
  submitText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.7,
  },
});
