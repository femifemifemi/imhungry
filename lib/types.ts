// Shared types. These mirror the spec's data model so the backend (Milestone 2)
// can import the same definitions instead of redefining them.

export const MOODS = ["light", "medium", "heavy", "sweet"] as const;
export type Mood = (typeof MOODS)[number];

// A cuisine chip cycles: neutral -> craving -> nope -> neutral
export type ChipState = "neutral" | "craving" | "nope";

// What her screen sends to POST /api/requests (Milestone 2).
export type NewHungerRequest = {
  mood: Mood | null;
  cravings: string[];
  nopes: string[];
  surpriseMe: boolean;
};
