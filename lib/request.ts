// Pure functions only: no React, no network. That makes them easy to test,
// and the server can reuse the same validation in Milestone 2.
import type { ChipState, Mood, NewHungerRequest } from "./types";

export function nextChipState(current: ChipState): ChipState {
  switch (current) {
    case "neutral":
      return "craving";
    case "craving":
      return "nope";
    case "nope":
      return "neutral";
  }
}

// Spec US5: Surprise me requires a mood. Otherwise mood is optional.
export function canSend(mood: Mood | null, surpriseMe: boolean): boolean {
  return !surpriseMe || mood !== null;
}

export function buildRequest(
  mood: Mood | null,
  chips: Record<string, ChipState>,
  surpriseMe: boolean,
): NewHungerRequest {
  const entries = Object.entries(chips);
  return {
    mood,
    cravings: entries.filter(([, s]) => s === "craving").map(([c]) => c),
    nopes: entries.filter(([, s]) => s === "nope").map(([c]) => c),
    surpriseMe,
  };
}
