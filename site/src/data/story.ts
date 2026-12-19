/** One authoritative storyboard. `from`/`to` are fractions of the single scroll-progress value p (0..1). */
export const P_FILM_END = 0.85;

export type Scene = { id: string; n: number; label: string; from: number; to: number };

export const scenes: Scene[] = [
  { id: "arrival", n: 1, label: "Arrival", from: 0.0, to: 0.15 },
  { id: "rotation", n: 2, label: "Turn", from: 0.15, to: 0.3 },
  { id: "crack", n: 3, label: "Crack open", from: 0.3, to: 0.45 },
  { id: "blend", n: 4, label: "Inside the blend", from: 0.45, to: 0.65 },
  { id: "energy", n: 5, label: "Energy unleashed", from: 0.65, to: P_FILM_END },
];

/** Ingredient groups reveal one by one between these progress values. */
export const INGREDIENT_START = 0.468;
export const INGREDIENT_STEP = 0.024;
