"use client";

import { useEffect, useState } from "react";

const CARRIERS = [
  { id: "skt", name: "SKT", color: "from-rose-400 to-red-500" },
  { id: "kt", name: "KT", color: "from-slate-500 to-slate-700" },
  { id: "lg", name: "LG U+", color: "from-pink-400 to-fuchsia-500" },
  { id: "mvno-a", name: "알뜰폰 A", color: "from-emerald-400 to-teal-500" },
  { id: "mvno-b", name: "알뜰폰 B", color: "from-sky-400 to-indigo-500" },
];

// monthly: 약정(24개월) 기간 월 납부액 (단말 할부 포함)
// after: 약정/할부 종료 후 월 요금 (요금제만)
const PLANS = [
  { id: "5g-signature", name: "5G 시그니처", desc: "데이터 무제한 · 프리미엄", monthly: 125000, after: 89000 },
  { id: "5g-premium", name: "5G 프리미엄", desc: "데이터 무제한", monthly: 99000, after: 69000 },
  { id: "5g-standard", name: "5G 스탠다드", desc: "월 데이터 24GB", monthly: 72000, after: 45000 },
  { id: "5g-lite", name: "5G 라이트", desc: "월 데이터 8GB", monthly: 55000, after: 33000 },
  { id: "lte-basic", name: "LTE 베이직", desc: "알뜰 요금제", monthly: 29000, after: 19000 },
];

const won = (n: number) => n.toLocaleString("ko-KR");

interface Props {
  open: boolean;
  onClose: () => void;
  /** 선택 대상 제품명 (모달 헤더에 표시) */
  productName?: string;
}

/**
 * 스마트폰 구매 조건 선택 모달 (외부 제어형).
 * 시세 카드(폰)를 클릭하면 열립니다. 선택만 동작하며 실제 가격 연동은 없습니다.
 */
export function PhoneOptionsModal({ open, onClose, productName }: Props) {
  const [deviceOnly, setDeviceOnly] = useState(false);
  const [carrier, setCarrier] = useState<string | null>(null);
  const [plan, setPlan] = useState<string | null>(null);

  // ESC로 닫기 + 열렸을 때 배경 스크롤 잠금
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

  const canConfirm = deviceOnly || (carrier !== null && plan !== null);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="스마트폰 구매 조건 선택"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-3xl"
      >
        {/* 헤더 */}
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-black text-slate-900">스마트폰 구매 조건</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {productName ? (
                <>
                  <strong className="font-bold text-brand-700">{productName}</strong> 조건을 선택하세요.
                </>
              ) : (
                "조건을 선택하면 맞는 시세를 보여드려요."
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

        {/* 본문 (스크롤) */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* 공기계만 구매 */}
          <button
            type="button"
            onClick={() => setDeviceOnly((v) => !v)}
            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
              deviceOnly
                ? "border-brand-500 bg-brand-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div>
              <p className="font-bold text-slate-900">📦 공기계만 구매하기</p>
              <p className="mt-0.5 text-xs text-slate-500">통신사 가입 없이 단말기만 구매할게요.</p>
            </div>
            <span
              className={`flex size-6 items-center justify-center rounded-full border-2 ${
                deviceOnly ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300"
              }`}
            >
              {deviceOnly && (
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </button>

          {/* 통신사 선택 */}
          <section className={deviceOnly ? "pointer-events-none opacity-40" : ""}>
            <h3 className="mb-2 text-sm font-bold text-slate-900">통신사 선택</h3>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {CARRIERS.map((c) => {
                const active = carrier === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    disabled={deviceOnly}
                    onClick={() => setCarrier(c.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition ${
                      active ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`flex size-9 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-black text-white ${c.color}`}
                    >
                      {c.name.replace(" ", "").slice(0, 3)}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-700">{c.name}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 요금제 선택 */}
          <section className={deviceOnly ? "pointer-events-none opacity-40" : ""}>
            <h3 className="mb-2 text-sm font-bold text-slate-900">요금제 선택</h3>
            <div className="space-y-2">
              {PLANS.map((p) => {
                const active = plan === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={deviceOnly}
                    onClick={() => setPlan(p.id)}
                    className={`flex w-full flex-col rounded-xl border p-3 text-left transition ${
                      active ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.desc}</p>
                      </div>
                      <span className={`shrink-0 text-sm font-bold ${active ? "text-brand-700" : "text-slate-700"}`}>
                        월 {won(p.monthly)}원
                      </span>
                    </div>
                    <p className="mt-2 w-full border-t border-slate-100 pt-2 text-[11px] text-slate-400">
                      2년간 총 <strong className="font-semibold text-slate-500">{won(p.monthly * 24)}원</strong> 납부
                      · 이후 월 <strong className="font-semibold text-slate-500">{won(p.after)}원</strong>
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* 푸터 */}
        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={onClose}
            disabled={!canConfirm}
            className="w-full rounded-xl bg-brand-600 py-3.5 font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            {deviceOnly
              ? "공기계로 선택 완료"
              : canConfirm
                ? "선택 완료"
                : "통신사와 요금제를 선택하세요"}
          </button>
        </div>
      </div>
    </div>
  );
}
