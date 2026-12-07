import Link from "next/link";

export default function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#0f766e" />
      <path
        d="M10 26 L16 16 L21 22 L26 11 L30 15"
        fill="none"
        stroke="#fef3c7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="15" r="2.4" fill="#d97706" />
    </svg>
  );
}
