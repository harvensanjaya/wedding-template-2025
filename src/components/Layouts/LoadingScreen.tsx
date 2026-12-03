import { motion } from "motion/react";

interface LoadingScreenProps {
  title?: string;
  message?: string;
}

export default function LoadingScreen({
  title = "Wedding Invitation",
  message = "Mohon tunggu, sedang menyiapkan undangan digitalnya",
}: Readonly<LoadingScreenProps>) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-8 bg-black px-6 text-center text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Glow lembut di belakang */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/5 via-transparent to-white/5" />

      {/* Animasi: dua cincin berputar berlawanan arah + hati berdenyut */}
      <div className="relative flex h-28 w-28 items-center justify-center md:h-32 md:w-32">
        <motion.span
          className="absolute inset-0 rounded-full border border-white/20 border-t-white/80"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
        />
        <motion.span
          className="absolute inset-3 rounded-full border border-white/10 border-b-white/60"
          animate={{ rotate: -360 }}
          transition={{ duration: 3.2, ease: "linear", repeat: Infinity }}
        />
        <motion.span
          className="absolute inset-0 rounded-full bg-white/10"
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-white md:h-8 md:w-8"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity }}
        >
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.4 1.1 4.2 2.4h.1C11.1 6.1 12.5 5 14.5 5c3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21z" />
        </motion.svg>
      </div>

      <div className="flex flex-col items-center gap-3">
        <h2 className="font-italiana uppercase tracking-[0.25em] text-sm sm:text-base md:text-lg lg:text-xl">
          {title}
        </h2>

        <p className="max-w-xs font-inter font-extralight text-xs sm:text-sm md:text-base">
          {message}
        </p>

        {/* Titik-titik loading */}
        <div className="mt-1 flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -4, 0] }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
