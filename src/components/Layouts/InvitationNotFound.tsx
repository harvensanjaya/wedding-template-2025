import { Link } from "react-router-dom";

interface InvitationNotFoundProps {
  title?: string;
  message?: string;
}

export default function InvitationNotFound({
  title = "Undangan tidak ditemukan",
  message = "Tautan yang kamu buka mungkin salah ketik, sudah tidak berlaku, atau undangannya belum tersedia.",
}: InvitationNotFoundProps) {
  return (
    <main className="min-h-screen w-full flex flex-col bg-[#FAF7F0]">
      <div className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-md text-center">
          <svg
            viewBox="0 0 120 220"
            fill="none"
            stroke="#B08D4F"
            strokeWidth="1.4"
            strokeLinecap="round"
            aria-hidden="true"
            className="mx-auto h-24 w-auto opacity-70"
          >
            <path d="M60 210 C 58 160, 62 110, 58 20" />
            <path d="M58 60 C 40 50, 28 34, 26 10" />
            <path d="M60 95 C 80 86, 94 70, 98 46" />
            <path d="M58 130 C 38 124, 24 110, 18 88" />
            <path d="M60 165 C 82 158, 96 142, 100 118" />
          </svg>

          <p className="mt-8 text-sm tracking-widest text-[#5C6E52] uppercase">
            Error 404
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl text-[#17241C]">
            {title}
          </h1>
          <p className="mt-4 text-[#453F35] leading-relaxed">{message}</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="rounded-full bg-[#B08D4F] px-7 py-3 text-sm font-medium text-[#17241C] transition hover:bg-[#C29E5D]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <footer className="border-t border-[#E4DFD1] px-6 py-5 text-center flex flex-col items-center gap-1.5">
        <span className="text-[0.8rem] text-[#6B6656]">
          © {new Date().getFullYear()} Stellar Organizer. Seluruh hak cipta
          dilindungi.
        </span>
        <span className="text-xs text-[#6B6656]">
          Made by{" "}
          <a
            href="https://www.instagram.com/harvensnjaya/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#B08D4F] transition-colors hover:text-[#17241C]"
          >
            Harven Sanjaya
          </a>
        </span>
      </footer>
    </main>
  );
}
