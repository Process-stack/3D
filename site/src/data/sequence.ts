/** Pre-rendered Blender/Cycles film: one image per step of the single scroll-progress value. */
export const SEQUENCE = {
  count: 204,
  ext: "avif",
  width: { desktop: 1600, mobile: 900 },
  height: { desktop: 900, mobile: 1600 },
} as const;

export type Profile = "desktop" | "mobile";

export const frameUrl = (profile: Profile, index1: number) =>
  `/sequence/${profile}/${String(index1).padStart(4, "0")}.${SEQUENCE.ext}`;

/** Representative frame (1-based) per scene, used for the no-JS / reduced-motion / no-canvas layout. */
export const stillFrame: Record<string, number> = {
  arrival: 1,
  rotation: 52,
  crack: 96,
  blend: 134,
  energy: 204,
};
