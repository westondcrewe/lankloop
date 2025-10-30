"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { sampleWeeks } from "../../data/sampleData";
import QuestionCard, { QAAnswer } from "../../components/QuestionCard";

// Mock friend answers as before
const mockFriendAnswers: Record<number, QAAnswer[]> = {
  1: [
    { questionId: 1, user: "Kai",  text: "Watched a new standup special 😄", timestamp: 1696651200000 },
    { questionId: 2, user: "Jules",text: "My roommate brought me coffee!",    timestamp: 1696660000000 },
    { questionId: 3, user: "Mina", text: "Finish my capstone outline",         timestamp: 1696665000000 },
    { questionId: 1, user: "Jules",text: "Learned how to pickle onions 🧅",    timestamp: 1696670000000 },
  ],
};

const lsKeyForUserAnswer = (weekId: number, qid: number, username: string) =>
  `lankloop:userAnswer:w${weekId}:q${qid}:u:${username}`;

const lsKeyForReveal = (weekId: number, qid: number, username: string) =>
  `lankloop:revealed:w${weekId}:q${qid}:u:${username}`;

export default function ForumPage() {
  const { id } = useParams<{ id: string }>();
  const weekId = Number(id);
  const week = sampleWeeks.find((w) => w.id === weekId);

  const [username, setUsername] = useState("Ann");
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [myAnswers, setMyAnswers] = useState<Record<number, QAAnswer>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const friendsForWeek = useMemo<QAAnswer[]>(
    () => mockFriendAnswers[weekId] ?? [],
    [weekId]
  );

  useEffect(() => {
    if (!week) return;
    const nextMy: Record<number, QAAnswer> = {};
    const nextRev: Record<number, boolean> = {};
    week.questions.forEach((q) => {
      const saved = localStorage.getItem(lsKeyForUserAnswer(weekId, q.id, username));
      if (saved) {
        try {
          nextMy[q.id] = JSON.parse(saved) as QAAnswer;
        } catch {}
      }
      const savedRev = localStorage.getItem(lsKeyForReveal(weekId, q.id, username));
      nextRev[q.id] = savedRev === "1";
    });
    setMyAnswers(nextMy);
    setRevealed(nextRev);
  }, [week, weekId, username]);

  if (!week) return <p className="px-4 py-8">Week not found.</p>;

  const handleChangeDraft = (qid: number, val: string) =>
    setDrafts((d) => ({ ...d, [qid]: val }));

  const submitAnswer = (qid: number) => {
    const text = (drafts[qid] ?? "").trim();
    if (!text) return;
    const answer: QAAnswer = { questionId: qid, user: username, text, timestamp: Date.now() };
    localStorage.setItem(lsKeyForUserAnswer(weekId, qid, username), JSON.stringify(answer));
    localStorage.setItem(lsKeyForReveal(weekId, qid, username), "1");
    setMyAnswers((m) => ({ ...m, [qid]: answer }));
    setRevealed((r) => ({ ...r, [qid]: true }));
    setDrafts((d) => ({ ...d, [qid]: "" }));
  };

  const getAllAnswersForQuestion = (qid: number): QAAnswer[] => {
    const mine = myAnswers[qid] ? [myAnswers[qid]] : [];
    const friends = friendsForWeek.filter((a) => a.questionId === qid);
    return [...friends, ...mine].sort((a, b) => a.timestamp - b.timestamp);
  };

  return (
    <main className="relative">
      <Link href="/" className="text-blue-700 underline mb-6 inline-block">
        ← Back to archive
      </Link>

      {/* Temporary username control */}
      <div className="mb-6 flex items-center gap-2">
        <label htmlFor="name" className="text-sm text-gray-700">Your name:</label>
        <input
          id="name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border rounded-md px-2 py-1 bg-white/80"
          placeholder="Enter your name"
        />
      </div>

      <h1 className="text-2xl font-bold mb-2">{week.title}</h1>
      <p className="text-gray-600 mb-8">{week.dateRange}</p>

      <div className="space-y-8">
        {week.questions.map((q) => {
          const isRevealed = !!revealed[q.id];
          const visibleAnswers = isRevealed ? getAllAnswersForQuestion(q.id) : [];
          const friendsCount = friendsForWeek.filter(a => a.questionId === q.id).length;

          return (
            <QuestionCard
              key={q.id}
              questionId={q.id}
              questionText={q.text}
              username={username}
              draft={drafts[q.id] ?? ""}
              onDraftChange={handleChangeDraft}
              onSubmit={async (qid) => { submitAnswer(qid); }}
              isRevealed={isRevealed}
              visibleAnswers={visibleAnswers}
              friendsCount={friendsCount}
            />
          );
        })}
      </div>
    </main>
  );
}