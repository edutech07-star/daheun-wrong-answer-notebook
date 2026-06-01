"use client";

interface BelugaIconProps {
  size?: number;
  className?: string;
}

/** 귀여운 벨루가(흰돌고래) SVG 아이콘 */
export default function BelugaIcon({ size = 140, className = "" }: BelugaIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="bel-body" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f4faff" />
          <stop offset="100%" stopColor="#cfe6f4" />
        </radialGradient>
        <radialGradient id="bel-belly" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e9f4fc" />
        </radialGradient>
        <radialGradient id="bel-cheek" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc4dc" />
          <stop offset="100%" stopColor="#ffc4dc" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 작은 물방울 장식 */}
      <circle cx="22" cy="32" r="5" fill="#a8d8f0" opacity="0.55" />
      <circle cx="14" cy="50" r="3" fill="#a8d8f0" opacity="0.45" />
      <circle cx="200" cy="30" r="4" fill="#a8d8f0" opacity="0.5" />
      <circle cx="208" cy="48" r="2.5" fill="#a8d8f0" opacity="0.35" />

      {/* 꼬리 (위 플루크) */}
      <path
        d="M 38 78 C 22 64 8 50 4 38 C 16 46 30 62 40 80 Z"
        fill="#dbeaf5"
        stroke="#9bc3df"
        strokeWidth="1.5"
      />
      {/* 꼬리 (아래 플루크) */}
      <path
        d="M 38 96 C 22 110 8 124 4 136 C 16 128 30 112 40 94 Z"
        fill="#dbeaf5"
        stroke="#9bc3df"
        strokeWidth="1.5"
      />

      {/* 몸통 */}
      <path
        d="
          M 38 78
          C 56 50, 92 36, 128 32
          C 158 30, 184 38, 200 56
          C 210 66, 216 78, 214 88
          C 212 96, 204 102, 192 104
          C 178 102, 170 96, 168 90
          C 168 84, 172 80, 178 80
          C 184 80, 188 84, 188 88
          C 188 92, 184 94, 180 94
          L 178 92
          C 182 90, 184 88, 184 86
          C 184 84, 182 82, 180 82
          C 174 82, 170 86, 172 92
          C 174 100, 184 104, 196 104
          C 178 116, 148 124, 116 124
          C 88 124, 60 116, 42 102
          L 38 96
          Z
        "
        fill="url(#bel-body)"
        stroke="#8fb9d8"
        strokeWidth="2"
      />

      {/* 배 부분 (밝게) */}
      <path
        d="
          M 52 98
          C 76 112, 110 118, 142 112
          C 162 108, 180 100, 192 92
          C 184 104, 168 114, 148 118
          C 116 124, 80 120, 58 108 Z
        "
        fill="url(#bel-belly)"
        opacity="0.95"
      />

      {/* 등 멜론(둥근 이마) 강조 */}
      <ellipse cx="108" cy="48" rx="42" ry="20" fill="#ffffff" opacity="0.7" />

      {/* 등지느러미 자리 (벨루가는 등지느러미가 없음 - 작은 능선만) */}
      <path
        d="M 90 38 Q 112 30 134 36"
        stroke="#bcd9ee"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* 가슴지느러미 */}
      <path
        d="M 92 110 C 92 124, 96 138, 108 142 C 112 130, 110 118, 102 110 Z"
        fill="#d2e7f5"
        stroke="#9bc3df"
        strokeWidth="1.5"
      />

      {/* 분수공 */}
      <ellipse cx="118" cy="38" rx="3.5" ry="2" fill="#7da4c2" />

      {/* 분수공에서 나오는 작은 물방울 */}
      <circle cx="118" cy="22" r="3" fill="#bfe4fb" opacity="0.85" />
      <circle cx="114" cy="14" r="2" fill="#bfe4fb" opacity="0.6" />
      <circle cx="122" cy="10" r="1.5" fill="#bfe4fb" opacity="0.5" />

      {/* 볼터치(핑크) */}
      <circle cx="172" cy="78" r="9" fill="url(#bel-cheek)" />

      {/* 눈 흰자 */}
      <circle cx="178" cy="62" r="7.5" fill="white" stroke="#6b95b3" strokeWidth="1" />
      {/* 눈 검정 */}
      <circle cx="178" cy="62" r="5" fill="#1a2c40" />
      {/* 눈 반짝임 */}
      <circle cx="175.5" cy="59.5" r="2.2" fill="white" />
      <circle cx="180" cy="64.5" r="1" fill="white" opacity="0.85" />

      {/* 미소 입 */}
      <path
        d="M 192 78 Q 202 86, 210 86"
        stroke="#1a2c40"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 200 86 Q 205 90, 208 88"
        stroke="#1a2c40"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
