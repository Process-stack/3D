export type Edition = {
  id: string;
  name: string;
  /** Normalised art texture (body width × can height crop of the supplied pack shot). */
  texture: string;
  /** Front pack shot used for the no-WebGL fallback. */
  still: string;
  /** Restrained accent sampled from the can's own dominant ink. */
  accent: string;
};

export const editions: Edition[] = [
  { id: "classic", name: "Classic Xtreme", texture: "/textures/classic.webp", still: "/posters/classic.webp", accent: "#5a63ff" },
  { id: "green", name: "Green Maniac", texture: "/textures/green.webp", still: "/posters/green-maniac.webp", accent: "#3fe06b" },
  { id: "tropical", name: "Tropical Punch", texture: "/textures/tropical.webp", still: "/posters/tropical-punch.webp", accent: "#ff7a2e" },
  { id: "rasp", name: "Rasp & Furious", texture: "/textures/rasp.webp", still: "/posters/rasp-furious.webp", accent: "#1fd8e6" },
  { id: "light", name: "Xtremely Light", texture: "/textures/light.webp", still: "/posters/xtremely-light.webp", accent: "#3d97ff" },
  { id: "shrek", name: "Shrek Attack", texture: "/textures/shrek.webp", still: "/posters/shrek-attack.webp", accent: "#27d3c4" },
];
