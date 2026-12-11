import AsyncStorage from '@react-native-async-storage/async-storage';

import { CATEGORIES, type CategoryId, type HighScores } from '@/src/types/game';

/** Bumped when category ids change so stale scores are not shown under new names. */
const STORAGE_KEY = 'bilgi-carki-teknoloji.highScores.v2';
const LEGACY_STORAGE_KEYS = [
  'bilgi-carki.highScores.v1',
  'pasaparola.highScores.v1',
];

const VALID_CATEGORY_IDS = new Set<string>(CATEGORIES.map((c) => c.id));

function filterKnownScores(scores: HighScores): HighScores {
  const next: HighScores = {};
  for (const [id, value] of Object.entries(scores)) {
    if (VALID_CATEGORY_IDS.has(id) && typeof value === 'number') {
      next[id] = value;
    }
  }
  return next;
}

async function clearLegacyKeys(): Promise<void> {
  await Promise.all(
    LEGACY_STORAGE_KEYS.map((key) => AsyncStorage.removeItem(key)),
  );
}

export async function loadHighScores(): Promise<HighScores> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      await clearLegacyKeys();
      return {};
    }
    const parsed = JSON.parse(raw) as HighScores;
    return filterKnownScores(parsed ?? {});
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
