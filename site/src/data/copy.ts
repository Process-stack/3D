/** All public copy that is not a product name. Product facts come only from the supplied document / the supplied Classic formula. */
export const brand = {
  name: "Xtreme Energy Drink",
  maker: "Agro Thai Foods Pvt. Ltd.",
  pack: "330 ml can",
};

export const ingredientGroups = [
  { id: "base", label: "Base", items: "Carbonated water." },
  { id: "sweeteners", label: "Sweeteners", items: "Sugar, glucose-fructose syrup, dextrose." },
  { id: "energy", label: "Energy & focus", items: "Caffeine (105 mg per 330 ml can), taurine (1,000 mg per 330 ml can), glucuronolactone, inositol." },
  { id: "vitamins", label: "Vitamins", items: "Niacin (B3), pantothenic acid (B5), B6, B12." },
  { id: "acidity", label: "Acidity regulators", items: "Sodium citrate (E331), citric acid (E330)." },
  { id: "colour", label: "Colour & flavouring", items: "Flavourings, caramel colour (E150d)." },
  { id: "preservatives", label: "Preservatives", items: "Class II: sodium benzoate (E211), potassium sorbate (E202)." },
] as const;

export const filmCopy = {
  arrival: {
    eyebrow: "Xtreme Energy Drink",
    title: "Crack open Xtreme.",
    body: "Classic, 330 ml. Scroll to turn the can, open it and look inside.",
    primary: "Choose your edition",
    secondary: "See the formula",
    cue: "Scroll",
  },
  rotation: {
    eyebrow: "01 · The can",
    title: "Lift it. Turn it.",
    body: "Xtreme Classic, 330 ml. The turn follows your scroll, and runs backwards when you do.",
  },
  crack: {
    eyebrow: "02 · The tab",
    title: "Crack it open.",
    body: "The tab lifts, the tongue gives way inward and the carbonation escapes.",
  },
  blend: {
    eyebrow: "03 · The Classic formula",
    title: "Inside the blend.",
    note: "Conceptual illustration of the supplied Classic formula. It is not a depiction of manufacturing.",
    source: "Formula and amounts supplied for Classic. Other editions' formulas were not provided.",
  },
  energy: {
    eyebrow: "04 · Unleashed",
    title: "Energy, released.",
    body: "Xtreme Classic, 330 ml.",
    cta: "Explore the six editions",
  },
};

export const editionsCopy = {
  eyebrow: "Six Xtreme editions",
  title: "Pick your Xtreme.",
  body: "Six can designs from the Xtreme Energy Drink range. Choose one to bring it forward.",
};
