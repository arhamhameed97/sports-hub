import type { SportSlug } from "@/lib/types";

export type SportMeta = {
  slug: SportSlug;
  label: string;
  hint: string;
};

export const sports: readonly SportMeta[] = [
  {
    slug: "badminton",
    label: "Badminton",
    hint: "Rackets, shuttles, court shoes",
  },
  { slug: "tennis", label: "Tennis", hint: "Rackets, strings, balls" },
  {
    slug: "basketball",
    label: "Basketball",
    hint: "Hoops gear & footwear",
  },
  { slug: "football", label: "Football", hint: "Boots, balls, training" },
  { slug: "running", label: "Running", hint: "Road & trail footwear" },
  { slug: "training", label: "Training", hint: "Recovery & strength" },
] as const;
