"use client";
import Link from "next/link";
import { WeekForum } from "../data/sampleData";

export default function WeekCard({ week }: { week: WeekForum }) {
  return (
    <Link
      href={`/forum/${week.id}`}
      className="
        block p-4 rounded-2xl
        bg-white/75 border border-white/50 backdrop-blur-md
        shadow-[0_4px_20px_rgba(99,102,241,0.08)]
        hover:shadow-[0_6px_30px_rgba(244,114,182,0.2)]
        hover:scale-[1.02]
        transition-all duration-300
      "
    >
      <h3 className="text-lg font-semibold text-primary">{week.title}</h3>
      <p className="text-gray-600 text-sm">{week.dateRange}</p>
    </Link>
  );
}
