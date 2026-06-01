"use client";

export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

const SUBJECTS: { label: Subject; emoji: string; bg: string; ring: string }[] = [
  { label: "국어", emoji: "📖", bg: "bg-[#fff0d4]", ring: "ring-[#ffb84d]" },
  { label: "영어", emoji: "🌍", bg: "bg-[#d4f0ff]", ring: "ring-[#4db6ff]" },
  { label: "수학", emoji: "📐", bg: "bg-[#e0e8ff]", ring: "ring-[#7c8dff]" },
  { label: "과학", emoji: "🔬", bg: "bg-[#d6f5e1]", ring: "ring-[#4dd086]" },
  { label: "역사", emoji: "🏛️", bg: "bg-[#ffd9d9]", ring: "ring-[#ff8a8a]" },
];

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

/** 5과목 선택 버튼 (귀여운 파스텔 스타일) */
export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SUBJECTS.map(({ label, emoji, bg, ring }) => {
        const active = selected === label;
        return (
          <button
            key={label}
            onClick={() => onChange(label)}
            className={`px-6 py-3 rounded-2xl border-2 border-white font-bold text-base text-[#0f4a8a] transition-all duration-200 shadow-sm
              ${bg}
              ${active ? `ring-4 ${ring} scale-110 shadow-lg` : "hover:scale-105 hover:shadow-md"}
            `}
          >
            <span className="text-2xl mr-1">{emoji}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
