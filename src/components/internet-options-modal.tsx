"use client";

import { useEffect, useState } from "react";
import type { InternetCarrier } from "@/lib/types";

const won = (n: number) => n.toLocaleString("ko-KR");

interface Props {
  open: boolean;
  onClose: () => void;
  carrier: InternetCarrier;
}

/**
 * 인터넷 속도 선택 모달 (단순형).
 * 선택한 통신사의 속도별 4종 중 하나를 고릅니다. 선택만 동작합니다.
 */
export function InternetOptionsModal({ open, onClose, carrier }: Props) {
  const [speed, setSpeed] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${carrier.name} 인터넷 속도 선택`}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-3xl"
      >
        {/* 헤더 */}
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <span
              className={`flex size-10 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-black text-white ${carrier.color}`}
            >
              {carrier.short}
            </span>
            <div>
              <h2 className="text-lg font-black text-slate-900">{carrier.name} 인터넷</h2>
              <p className="mt-0.5 text-sm text-slate-500">속도를 선택하세요.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* 속도 선택 */}
        <div className="space-y-2 p-5">
          <h3 className="mb-1 text-sm font-bold text-slate-900">속도 선택</h3>
          {carrier.speeds.map((s) => {
            const active = speed === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpeed(s.id)}
                className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                  active ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{s.label}</p>
                  <p className="text-xs text-slate-500">{s.tier}</p>
                </div>
                <span className={`text-sm font-bold ${active ? "text-brand-700" : "text-slate-600"}`}>
                  월 {won(s.monthly)}원
                </span>
              </button>
            );
          })}
        </div>

        {/* 푸터 */}
        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={onClose}
            disabled={speed === null}
            className="w-full rounded-xl bg-brand-600 py-3.5 font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            {speed ? "선택 완료" : "속도를 선택하세요"}
          </button>
        </div>
      </div>
    </div>
  );
}
