import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lankloop",
  description: "A private weekly forum for friends 💬",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="
          relative min-h-screen text-gray-800
          bg-gradient-to-br
          from-[var(--gradient-start)]
          via-[var(--gradient-mid)]
          to-[var(--gradient-end)]
          transition-colors duration-700
        "
      >
        {/* 🌫️ Soft mist overlay */}
        <div className="absolute inset-0 backdrop-blur-[80px] opacity-70 pointer-events-none" />

        <header
          className="
            relative py-5 shadow-sm sticky top-0 z-10
            bg-gradient-to-br
            from-[var(--gradient-start)]
            via-[var(--gradient-mid)]
            to-[var(--gradient-end)]
            bg-opacity-60
          "
        >
          <Link
            href="/"
            aria-label="Go to archive"
            className="
              block mx-auto w-max text-3xl font-extrabold
              bg-gradient-to-r
              from-[var(--color-primary-soft)]
              via-[var(--color-primary)]
              to-[var(--color-accent)]
              bg-clip-text text-transparent
              [text-shadow:0_0_8px_rgba(99,102,241,0.15)]
              transition hover:brightness-110 focus:outline-none
              focus-visible:ring-2 focus-visible:ring-primary/60 rounded-md
            "
          >
            LANKLOOP
          </Link>
        </header>

        <main className="relative z-10 max-w-3xl mx-auto px-4 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
