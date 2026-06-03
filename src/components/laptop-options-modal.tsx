"use client";

import { useEffect, useState } from "react";

const won = (n: number) => n.toLocaleString("ko-KR");

interface Props {
  open: boolean;
  onClose: () => void;
  productName?: string;
  /** 최저 시세 (할부금 계산 기준) */
  price: number;
}

/**
 * 노트북 구매 옵션 모달 (단순형).
 * 통신사/요금제 개념이 없어 결제 방식(일시불/무이자 할부)만 선택합니다.
 */
export function LaptopOptionsModal({ open, onClose, productName, price }: Props) {
  const [method, setMethod] = useState<string | null>(null);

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

  const methods = [
    { id: "lump", name: "일시불", note: `${won(price)}원 일시 결제` },
    { id: "install-12", name: "무이자 할부 12개월", note: `월 ${won(Math.round(price / 12))}원` },
    { id: "install-24", name: "무이자 할부 24개월", note: `월 ${won(Math.round(price / 24))}원` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="노트북 구매 옵션"
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-3xl"
      >
        {/* 헤더 */}
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-black text-slate-900">노트북 구매 옵션</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {productName ? (
                <>
                  <strong className="font-bold text-brand-700">{productName}</strong> 결제 방식을 선택하세요.
                </>
              ) : (
                "결제 방식을 선택하세요."
              )}
            </p>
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

        {/* 최저 시세 요약 */}
        <div className="flex items-center justify-between bg-brand-50 px-5 py-3">
          <span className="text-sm font-medium text-slate-600">최저 시세</span>
          <span className="text-lg font-black text-brand-700">{won(price)}원</span>
        </div>

        {/* 결제 방식 */}
        <div className="space-y-2 p-5">
          <h3 className="mb-1 text-sm font-bold text-slate-900">결제 방식</h3>
          {methods.map((m) => {
            const active = method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                  active ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <span className="text-sm font-bold text-slate-900">{m.name}</span>
                <span className={`text-sm font-semibold ${active ? "text-brand-700" : "text-slate-500"}`}>
                  {m.note}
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
            disabled={method === null}
            className="w-full rounded-xl bg-brand-600 py-3.5 font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            {method ? "선택 완료" : "결제 방식을 선택하세요"}
          </button>
        </div>
      </div>
    </div>
  );
}
