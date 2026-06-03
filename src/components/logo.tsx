import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="값보기 홈">
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand-600 text-white">
        {/* 가격표 아이콘 */}
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
          <path
            d="M3 8.5 8.5 3H21v12.5L15.5 21 3 8.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="8" r="1.6" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-black tracking-tight text-slate-900">값보기</span>
        <span className="text-[10px] font-semibold tracking-wide text-brand-600">
          PRICEPEEK
        </span>
      </span>
    </Link>
  );
}
