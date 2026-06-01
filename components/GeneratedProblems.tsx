"use client";

import { useState } from "react";

export interface SimilarProblem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface BlankProblem {
  number: number;
  sentence: string;
  answer: string;
  hint?: string;
}

interface GeneratedProblemsProps {
  similarProblems: SimilarProblem[];
  blankProblems: BlankProblem[];
}

const CIRCLED = ["①", "②", "③", "④", "⑤"];

/** 생성된 유사 문제와 빈칸 채우기 10문제 표시 */
export default function GeneratedProblems({ similarProblems, blankProblems }: GeneratedProblemsProps) {
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});

  const toggleAnswer = (key: string) => {
    setShowAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* 유사 문제 */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📝</span>
          <h3 className="text-xl font-extrabold text-[#0f4a8a]">유사 문제 ({similarProblems.length}개)</h3>
        </div>
        <div className="space-y-4">
          {similarProblems.map((p) => (
            <div key={p.number} className="cloud-card p-5">
              <p className="font-bold text-[#0f4a8a] mb-3">
                <span className="bg-[#1f6fb5] text-white text-sm px-3 py-0.5 rounded-full mr-2">{p.number}번</span>
                {p.question}
              </p>
              {p.options && p.options.length > 0 && (
                <ol className="space-y-1 mb-3 pl-2">
                  {p.options.map((opt, i) => (
                    <li key={i} className="text-[#0f4a8a] text-sm">
                      <span className="font-semibold mr-2">{CIRCLED[i] ?? `${i + 1}.`}</span>
                      {opt}
                    </li>
                  ))}
                </ol>
              )}
              <button
                onClick={() => toggleAnswer(`s-${p.number}`)}
                className="text-sm text-white bg-[#7cc6f5] hover:bg-[#1f6fb5] font-bold px-3 py-1 rounded-full transition-colors"
              >
                {showAnswers[`s-${p.number}`] ? "정답 숨기기 ▲" : "정답 보기 ▼"}
              </button>
              {showAnswers[`s-${p.number}`] && (
                <div className="mt-2 bg-[#fff9e6] rounded-xl p-3 border-2 border-[#ffe0a0]">
                  <p className="text-[#0f4a8a] font-bold text-sm">정답: {p.answer}</p>
                  <p className="text-[#1f6fb5] text-sm mt-1">{p.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">✏️</span>
          <h3 className="text-xl font-extrabold text-[#0f4a8a]">핵심 개념 빈칸 채우기 (10문제)</h3>
        </div>
        <div className="space-y-3">
          {blankProblems.map((p) => (
            <div key={p.number} className="cloud-card p-4">
              <p className="text-[#0f4a8a] font-medium mb-2">
                <span className="bg-[#7cc6f5] text-white text-sm px-3 py-0.5 rounded-full mr-2">{p.number}번</span>
                {p.sentence}
              </p>
              {p.hint && <p className="text-xs text-[#1f6fb5] mb-2">💡 힌트: {p.hint}</p>}
              <button
                onClick={() => toggleAnswer(`b-${p.number}`)}
                className="text-sm text-white bg-[#7cc6f5] hover:bg-[#1f6fb5] font-bold px-3 py-1 rounded-full transition-colors"
              >
                {showAnswers[`b-${p.number}`] ? "정답 숨기기 ▲" : "정답 보기 ▼"}
              </button>
              {showAnswers[`b-${p.number}`] && (
                <div className="mt-2 bg-[#fff9e6] rounded-lg px-3 py-2 border-2 border-[#ffe0a0]">
                  <p className="text-[#0f4a8a] font-bold text-sm">정답: {p.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
