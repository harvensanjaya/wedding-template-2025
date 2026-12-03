import { motion } from "motion/react";
import { useState } from "react";

import defaultCoverImage from "../../assets/cover.jpg";
import Button from "../Elements/Button";

interface CoverScreenProps {
  onClick?: () => void;
  coverImage?: string;
  groomName?: string;
  brideName?: string;
  weddingDate?: string;
  guestName?: string;
  requireCode?: boolean;
  onVerifyCode?: (code: string) => Promise<void> | void;
  verifyLoading?: boolean;
  verifyError?: string | null;
}

function getFirstName(fullName: string): string {
  return fullName.trim().split(" ")[0] ?? fullName;
}

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export default function CoverScreen({
  onClick = () => {},
  coverImage = defaultCoverImage,
  groomName = "...",
  brideName = "...",
  weddingDate = "",
  guestName = "Guest",
  requireCode = false,
  onVerifyCode = async () => {},
  verifyLoading = false,
  verifyError = null,
}: Readonly<CoverScreenProps>) {
  const [code, setCode] = useState("");

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    onVerifyCode(code);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[55] overflow-hidden bg-black"
      initial="hidden"
      animate="visible"
      exit={{
        y: "-100%",
        transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
      }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.5 } },
      }}
    >
      <motion.img
        src={coverImage}
        alt="Cover"
        className="absolute inset-0 h-full w-full object-cover"
        variants={fade}
        transition={{ duration: 1.3 }}
      />

      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/70" />

      <div className="relative z-10 flex h-full flex-col items-center px-6 pb-10 sm:pb-14 text-center text-white">
        <motion.div
          className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.5 } },
          }}
          transition={{ duration: 1.3 }}
        >
          <motion.h2
            className="font-italiana uppercase tracking-[0.25em] lg:text-xl md:text-lg sm:text-base text-xs transition-all duration-300"
            variants={fade}
            transition={{ duration: 1.3 }}
          >
            The Wedding Of
          </motion.h2>
          <motion.h1
            className="font-italiana uppercase tracking-wide text-balance lg:text-5xl md:text-4xl sm:text-3xl text-2xl transition-all duration-300"
            variants={fade}
            transition={{ duration: 1.3 }}
          >
            {getFirstName(groomName)} & {getFirstName(brideName)}
          </motion.h1>
          <motion.p
            className="font-inter uppercase font-extralight tracking-[0.3em] lg:text-base md:text-sm text-xs transition-all duration-300"
            variants={fade}
            transition={{ duration: 1.3 }}
          >
            {weddingDate}
          </motion.p>
        </motion.div>

        <motion.div
          className="flex w-full flex-col items-center"
          variants={fade}
          transition={{ duration: 1.3 }}
        >
          <p className="font-inter font-extralight lg:text-lg sm:text-base text-sm transition-all duration-300">
            Dear, {guestName}
          </p>
          <p className="font-inter font-extralight lg:text-lg sm:text-base text-sm pb-5 transition-all duration-300">
            you are invited
          </p>

          {requireCode ? (
            <form
              onSubmit={handleVerify}
              className="flex w-full max-w-70 flex-col items-center gap-3"
            >
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter your invitation code"
                className="w-full border border-white/60 bg-white/10 p-2 text-center font-inter font-light text-white placeholder:text-white/60 backdrop-blur-sm focus:bg-white/20 focus:outline-none"
              />
              {verifyError && (
                <p className="text-center text-xs text-red-300">
                  {verifyError}
                </p>
              )}
              <Button
                type="submit"
                disabled={verifyLoading}
                className="w-fit rounded-none bg-none border"
              >
                {verifyLoading ? "VERIFYING..." : "VERIFY & OPEN"}
              </Button>
            </form>
          ) : (
            <Button className="rounded-none bg-none border" onClick={onClick}>
              Open Full Invitation
            </Button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
