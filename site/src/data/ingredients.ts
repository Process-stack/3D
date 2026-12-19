export type IngredientGroup = {
  label: string;
  details: string;
};

export const classicIngredients: IngredientGroup[] = [
  { label: "Base", details: "Carbonated water" },
  { label: "Sweeteners", details: "Sugar · Glucose-fructose syrup · Dextrose" },
  {
    label: "Energy & focus",
    details: "Caffeine — 105 mg per can · Taurine — 1,000 mg per can · Glucuronolactone · Inositol",
  },
  {
    label: "Vitamins",
    details: "Vitamin B3 (niacin) · B5 (pantothenic acid) · B6 · B12",
  },
  {
    label: "Acidity regulators",
    details: "Sodium citrate (E331) · Citric acid (E330)",
  },
  { label: "Color & flavouring", details: "Flavourings · Caramel color (E150d)" },
  {
    label: "Preservatives",
    details: "Class II · Sodium benzoate (E211) · Potassium sorbate (E202)",
  },
];
