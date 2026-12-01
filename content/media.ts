import type { StaticImageData } from "next/image";
import consultation from "@/assets/images/consultation.jpg";
import heroPuzzle from "@/assets/images/hero-puzzle.jpg";
import reflection from "@/assets/images/reflection.jpg";
import wellbeingTiles from "@/assets/images/wellbeing-tiles.jpg";
import sessionChild from "@/assets/images/session-child.jpg";
import illustrationCalm from "@/assets/images/illustration-calm.jpg";
import illustrationMind from "@/assets/images/illustration-mind.jpg";
import phase1 from "@/assets/images/phase1.jpg";
import phase2 from "@/assets/images/phase2.jpg";
import phase3 from "@/assets/images/phase3.jpg";
import serv1 from "@/assets/images/serv1.jpg";
import serv2 from "@/assets/images/serv2.jpg";
import serv3 from "@/assets/images/serv3.jpg";
import serv4 from "@/assets/images/serv4.png";
import drAdodo from "@/assets/about/dr-isoken-adodo.jpg";
import jaswinJohn from "@/assets/about/jaswin-john.jpg";
import logoMark from "@/assets/images/logo.png";

export const media = {
  consultation,
  heroPuzzle,
  reflection,
  wellbeingTiles,
  sessionChild,
  illustrationCalm,
  illustrationMind,
  phase1,
  phase2,
  phase3,
  drAdodo,
  jaswinJohn,
  logoMark,
} satisfies Record<string, StaticImageData>;

/** Primary image per service slug. */
export const serviceImages: Record<string, StaticImageData> = {
  adhd: serv1,
  asd: serv4,
  psychoed: serv3,
  neuro: heroPuzzle,
  assessments: phase1,
  mmpi: reflection,
  "pre-surgical": serv2,
  additional: phase3,
};
