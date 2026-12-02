// The loaded cuisines array. Add to it over time.
// Her chips and (later) the option catalog both read from this one list.
export const CUISINES = [
  "American",
  "Chinese",
  "Caribbean",
  "Ethiopian",
  "Indian",
  "Italian",
  "Japanese",
  "Korean",
  "Mediterranean",
  "Mexican",
  "Nigerian",
  "Thai",
  "Vietnamese",
] as const;

export type Cuisine = (typeof CUISINES)[number];
