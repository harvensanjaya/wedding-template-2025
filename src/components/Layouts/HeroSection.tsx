import { motion } from "motion/react";
import { fadeUpSection } from "../utils/sectionAnimation";

import defaultHero from "../../assets/hero.jpg";

interface HeroSectionProps {
  id?: string;
  groomName?: string;
  brideName?: string;
  weddingDate?: string;
  jumbotronImage?: string;
}

function getFirstName(fullName: string): string {
  return fullName.trim().split(" ")[0] ?? fullName;
}

// "24 November 2025" -> "24 • November • 2025"
function formatDateWithDots(date: string): string {
  return date.split(" ").filter(Boolean).join(" • ");
}

export default function HeroSection({
  id = "",
  groomName = "...",
  brideName = "...",
  weddingDate = "",
  jumbotronImage = defaultHero,
}: Readonly<HeroSectionProps>) {
  return (
    <motion.div
      className="relative w-full h-svh overflow-hidden"
      id={id}
      variants={fadeUpSection}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <img
        src={jumbotronImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay gelap: atas lebih pekat supaya navbar transparan tetap terbaca */}
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/25 to-black/60" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 md:gap-6 px-6 text-center text-white">
        <h2 className="font-italiana uppercase tracking-[0.25em] lg:text-xl md:text-lg sm:text-base text-xs transition-all duration-300">
          The Wedding of
        </h2>

        <h1 className="font-italiana uppercase tracking-wide text-balance lg:text-5xl md:text-4xl sm:text-3xl text-2xl transition-all duration-300">
          {getFirstName(groomName)} & {getFirstName(brideName)}
        </h1>

        {weddingDate && (
          <p className="font-inter uppercase font-extralight tracking-[0.3em] lg:text-base md:text-sm text-xs transition-all duration-300">
            {formatDateWithDots(weddingDate)}
          </p>
        )}
      </div>
    </motion.div>
  );
}
