"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchBarProps {
  /** 초기 검색어 (검색 결과 페이지에서 사용) */
  initial?: string;
  /** 화면 크기 변형 */
  size?: "lg" | "md";
  placeholder?: string;
}

export function SearchBar({
  initial = "",
  size = "md",
  placeholder = "모델명을 입력하세요 — 예: 아이폰 15, 갤럭시 S24, 그램",
}: SearchBarProps) {
  const router = useRouter();
  const [value, setValue] = useState(initial);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  const big = size === "lg";

  return (
    <form
      onSubmit={submit}
      role="search"
      className={`flex w-full items-center gap-2 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-brand-500 ${
        big ? "p-2 pl-5" : "p-1.5 pl-4"
      }`}
    >
      <svg
        className={`shrink-0 text-slate-400 ${big ? "size-6" : "size-5"}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="시세 검색"
        className={`flex-1 bg-transparent outline-none placeholder:text-slate-400 ${
          big ? "text-base" : "text-sm"
        }`}
      />
      <button
        type="submit"
        className={`shrink-0 rounded-xl bg-brand-600 font-bold text-white transition hover:bg-brand-700 active:scale-95 ${
          big ? "px-6 py-3 text-base" : "px-4 py-2 text-sm"
        }`}
      >
        시세 보기
      </button>
    </form>
  );
}
