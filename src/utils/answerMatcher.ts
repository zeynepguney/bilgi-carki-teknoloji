import { normalizeTurkish } from './turkishNormalize';

export function matchesAnswer(
  userInput: string,
  answer: string,
  alternatives: string[] = [],
): boolean {
  const normalizedUser = normalizeTurkish(userInput);
  if (!normalizedUser) {
    return false;
  }

  const candidates = [answer, ...alternatives].map(normalizeTurkish);
  return candidates.includes(normalizedUser);
}
