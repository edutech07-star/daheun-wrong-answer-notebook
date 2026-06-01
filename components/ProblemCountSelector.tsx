"use client";

const COUNTS = [1, 2, 3, 5, 7, 10];

interface ProblemCountSelectorProps {
  selected: number;
  onChange: (count: number) => void;
}

/** 생성할 문제 개수 선택 (하늘색 동그라미) */
export default function ProblemCountSelector({ selected, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {COUNTS.map((count) => {
        const active = selected === count;
        return (
          <button
            key={count}
            onClick={() => onChange(count)}
            className={`w-14 h-14 rounded-full border-2 font-extrabold text-lg transition-all duration-200
              ${active
                ? "bg-[#1f6fb5] text-white border-white ring-4 ring-[#7cc6f5] scale-110 shadow-lg"
                : "bg-white border-[#7cc6f5] text-[#1f6fb5] hover:bg-[#e0f2ff] hover:scale-105"
              }`}
          >
            {count}
          </button>
        );
      })}
    </div>
  );
}
