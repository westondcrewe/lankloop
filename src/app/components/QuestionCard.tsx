"use client";
import { useState, KeyboardEvent } from "react";

export interface QAAnswer {
  questionId: number;
  user: string;
  text: string;
  timestamp: number;
}

interface QuestionCardProps {
  questionId: number;
  questionText: string;
  username: string;

  draft: string;
  onDraftChange: (questionId: number, value: string) => void;

  onSubmit: (questionId: number) => Promise<void> | void;

  isRevealed: boolean;
  visibleAnswers: QAAnswer[];
  friendsCount: number;
}

export default function QuestionCard({
  questionId,
  questionText,
  username,
  draft,
  onDraftChange,
  onSubmit,
  isRevealed,
  visibleAnswers,
  friendsCount,
}: QuestionCardProps) {
  const [submitting, setSubmitting] = useState(false);

  const doSubmit = async () => {
    if (!draft.trim() || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit(questionId);
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void doSubmit();
    }
  };

  return (
    <section
      className="
        bg-white/75 backdrop-blur-md border border-white/50
        rounded-2xl shadow-sm p-4
      "
    >
      <h2 className="font-semibold mb-2">{questionText}</h2>

      {/* Input area */}
      <div className="mb-3">
        <strong className="block mb-1">{username || "You"}</strong>

        <textarea
          value={draft}
          onChange={(e) => onDraftChange(questionId, e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full border rounded-md p-2 bg-white/90
                     focus:outline-none focus:ring focus:ring-primary/30"
          rows={2}
          placeholder="Write your answer..."
        />

        {/* ✅ Actual visible Submit button */}
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={doSubmit}
            disabled={!draft.trim() || submitting}
            aria-disabled={!draft.trim() || submitting}
            aria-label={`Submit answer for question ${questionId}`}
            className={`
              px-3 py-1.5 rounded-md text-white transition
              ${!draft.trim() || submitting
                ? "bg-primary/50 cursor-not-allowed"
                : "bg-primary hover:bg-primary/80"}
            `}
          >
            {submitting ? "Submitting…" : "Submit to reveal"}
          </button>

          {!isRevealed ? (
            <span className="text-sm text-gray-600">
              Answers hidden until you submit. ({friendsCount} friends answered)
              <span className="ml-2 text-gray-400">(⌘/Ctrl + Enter)</span>
            </span>
          ) : (
            <span className="text-sm text-gray-600">Answers revealed 🎉</span>
          )}
        </div>
      </div>

      {/* Answers list */}
      {isRevealed ? (
        <div className="space-y-2 pt-2 border-t border-gray-200/70">
          {visibleAnswers.length === 0 ? (
            <div className="text-sm text-gray-500">No answers yet.</div>
          ) : (
            visibleAnswers.map((a, i) => (
              <div key={i} className="bg-gray-50/80 rounded p-2">
                <strong className="block">{a.user}</strong>
                <p>{a.text}</p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="pt-2 border-t border-transparent">
          <div className="text-sm text-gray-500 italic">🔒 Hidden until you answer</div>
        </div>
      )}
    </section>
  );
}
