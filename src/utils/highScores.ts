import AsyncStorage from '@react-native-async-storage/async-storage';

import type { CategoryId, HighScores } from '@/src/types/game';

const STORAGE_KEY = 'bilgi-carki.highScores.v1';

export async function loadHighScores(): Promise<HighScores> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as HighScores;
    return parsed ?? {};
  } catch {
    return {};
  }
}

export async function saveHighScore(
  categoryId: CategoryId,
  score: number,
): Promise<HighScores> {
  const current = await loadHighScores();
  const previous = current[categoryId] ?? 0;
  if (score > previous) {
    current[categoryId] = score;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  }
  return current;
}
