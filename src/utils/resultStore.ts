import type { GameResultSummary } from '@/src/types/game';

let latestResult: GameResultSummary | null = null;

export function setLatestResult(result: GameResultSummary): void {
  latestResult = result;
}

export function getLatestResult(): GameResultSummary | null {
  return latestResult;
}

export function clearLatestResult(): void {
  latestResult = null;
}
