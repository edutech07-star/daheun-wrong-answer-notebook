"use client";

export interface ConceptData {
  topic: string;
  unit: string;
  summary: string;
  keywords: string[];
  problemType: string;
}

interface ConceptSummaryProps {
  data: ConceptData;
}

/** 주제 분석 및 핵심 개념 요약 카드 */
export default function ConceptSummary({ data }: ConceptSummaryProps) {
  return (
    <div className="cloud-card p-6 space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">🔍</span>
        <h3 className="text-xl font-extrabold text-[#0f4a8a]">문제 분석 결과</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#e0f2ff] rounded-2xl p-4 border-2 border-white">
          <p className="text-xs text-[#1f6fb5] font-bold uppercase tracking-wide mb-1">주제</p>
          <p className="text-[#0f4a8a] font-bold text-lg">{data.topic}</p>
        </div>
        <div className="bg-[#e0f2ff] rounded-2xl p-4 border-2 border-white">
          <p className="text-xs text-[#1f6fb5] font-bold uppercase tracking-wide mb-1">단원</p>
          <p className="text-[#0f4a8a] font-bold text-lg">{data.unit}</p>
        </div>
        <div className="bg-[#fff0d4] rounded-2xl p-4 border-2 border-white">
          <p className="text-xs text-[#b97a1a] font-bold uppercase tracking-wide mb-1">문제 유형</p>
          <p className="text-[#0f4a8a] font-semibold">{data.problemType}</p>
        </div>
        <div className="bg-[#ffe8f1] rounded-2xl p-4 border-2 border-white">
          <p className="text-xs text-[#c4427a] font-bold uppercase tracking-wide mb-1">핵심 키워드</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {data.keywords.map((kw, i) => (
              <span key={i} className="bg-[#1f6fb5] text-white text-xs font-bold px-2 py-1 rounded-full">{kw}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#f0faff] rounded-2xl p-4 border-2 border-white">
        <p className="text-xs text-[#1f6fb5] font-bold uppercase tracking-wide mb-2">단원 핵심 개념 요약</p>
        <p className="text-[#0f4a8a] leading-relaxed text-sm whitespace-pre-line">{data.summary}</p>
      </div>
    </div>
  );
}
