"use client";

import { useState } from "react";
import BelugaIcon from "@/components/BelugaIcon";
import SubjectSelector, { type Subject } from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ConceptSummary, { type ConceptData } from "@/components/ConceptSummary";
import GeneratedProblems, { type SimilarProblem, type BlankProblem } from "@/components/GeneratedProblems";

interface GenerateResult {
  concept: ConceptData;
  similarProblems: SimilarProblem[];
  blankProblems: BlankProblem[];
}

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [count, setCount] = useState<number>(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!subject || !imageBase64) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Image: imageBase64, subject, count }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "서버 오류가 발생했습니다.");
      }
      const data: GenerateResult = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류");
    } finally {
      setLoading(false);
    }
  };

  const canGenerate = !!subject && !!imageBase64 && !loading;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 배경 구름 장식 */}
      <div className="absolute top-12 left-8 text-7xl opacity-60 select-none">☁️</div>
      <div className="absolute top-32 right-12 text-6xl opacity-50 select-none">☁️</div>
      <div className="absolute top-[40%] left-4 text-5xl opacity-40 select-none">☁️</div>
      <div className="absolute bottom-32 right-8 text-6xl opacity-50 select-none">☁️</div>
      <div className="absolute top-[60%] right-[8%] text-4xl opacity-50 select-none animate-float">🫧</div>
      <div className="absolute top-[20%] left-[12%] text-3xl opacity-50 select-none animate-float">🫧</div>

      {/* 헤더 */}
      <header className="relative z-10 pt-8 pb-4">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-center gap-4">
          <div className="animate-float">
            <BelugaIcon size={110} />
          </div>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0f4a8a] drop-shadow-[2px_2px_0_rgba(255,255,255,0.9)]">
              🐳 다흔이의 오답노트
            </h1>
            <p className="text-[#1f6fb5] font-bold mt-2">
              벨루가와 함께 떠나는 AI 학습 모험 ✨
            </p>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 pb-12">
        {/* 히어로 안내 */}
        <div className="cloud-card p-6 mb-6 text-center">
          <p className="text-lg text-[#0f4a8a] font-bold">
            틀린 문제 사진을 올리면 벨루가가 분석해서
          </p>
          <p className="text-lg text-[#1f6fb5] font-extrabold mt-1">
            유사 문제와 빈칸 채우기 10문제를 만들어줘요! 🎈
          </p>
        </div>

        {/* STEP 1: 과목 선택 */}
        <section className="cloud-card p-6 mb-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#1f6fb5] text-white font-extrabold w-9 h-9 rounded-full flex items-center justify-center text-lg shadow">1</span>
            <h2 className="text-xl font-extrabold text-[#0f4a8a]">과목 선택</h2>
          </div>
          <SubjectSelector selected={subject} onChange={setSubject} />
        </section>

        {/* STEP 2: 이미지 업로드 */}
        <section className="cloud-card p-6 mb-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#1f6fb5] text-white font-extrabold w-9 h-9 rounded-full flex items-center justify-center text-lg shadow">2</span>
            <h2 className="text-xl font-extrabold text-[#0f4a8a]">문제 사진 업로드</h2>
          </div>
          <ImageUploader onImageSelect={(_, base64) => setImageBase64(base64)} imagePreview={imageBase64} />
        </section>

        {/* STEP 3: 문제 개수 */}
        <section className="cloud-card p-6 mb-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#1f6fb5] text-white font-extrabold w-9 h-9 rounded-full flex items-center justify-center text-lg shadow">3</span>
            <h2 className="text-xl font-extrabold text-[#0f4a8a]">생성할 문제 개수</h2>
          </div>
          <ProblemCountSelector selected={count} onChange={setCount} />
          <p className="text-center text-sm text-[#1f6fb5] font-bold mt-3">
            유사 문제 <span className="text-[#0f4a8a] text-base">{count}개</span> + 빈칸 채우기 <span className="text-[#0f4a8a] text-base">10개</span> 생성
          </p>
        </section>

        {/* 생성 버튼 */}
        <div className="flex justify-center mb-6">
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className={`px-10 py-4 rounded-full text-xl font-extrabold border-4 border-white transition-all duration-200
              ${canGenerate
                ? "bg-gradient-to-r from-[#7cc6f5] to-[#1f6fb5] text-white shadow-[0_6px_0_#0f4a8a] hover:scale-105 active:translate-y-1 active:shadow-[0_2px_0_#0f4a8a]"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            {loading ? "🌊 벨루가가 문제를 만들고 있어요..." : "✨ 문제 생성하기 ✨"}
          </button>
        </div>

        {/* 안내 */}
        {!subject && !imageBase64 && (
          <p className="text-center text-[#1f6fb5] font-bold">🐬 과목을 선택하고 문제 사진을 업로드해주세요</p>
        )}
        {subject && !imageBase64 && (
          <p className="text-center text-[#1f6fb5] font-bold">📷 문제 사진을 업로드해주세요</p>
        )}
        {!subject && imageBase64 && (
          <p className="text-center text-[#1f6fb5] font-bold">📚 과목을 선택해주세요</p>
        )}

        {/* 에러 */}
        {error && (
          <div className="bg-[#ffe0e0] border-2 border-[#ff8a8a] rounded-2xl p-4 text-[#a02020] font-bold mt-4">
            ❌ {error}
          </div>
        )}

        {/* 결과 */}
        {result && (
          <div className="mt-8 pt-6 border-t-4 border-dashed border-[#7cc6f5]">
            <h2 className="text-2xl md:text-3xl font-extrabold text-center text-[#0f4a8a] mb-6">
              🎉 분석 & 생성 완료! 🎉
            </h2>
            <ConceptSummary data={result.concept} />
            <div className="mt-6">
              <GeneratedProblems
                similarProblems={result.similarProblems}
                blankProblems={result.blankProblems}
              />
            </div>
          </div>
        )}
      </main>

      {/* 푸터 */}
      <footer className="relative z-10 py-6 text-center bg-white/50 backdrop-blur border-t-2 border-[#7cc6f5]">
        <p className="text-[#0f4a8a] font-bold">
          🐳 다흔이의 오답노트 · 벨루가와 함께하는 AI 학습 도우미 🐳
        </p>
      </footer>
    </div>
  );
}
