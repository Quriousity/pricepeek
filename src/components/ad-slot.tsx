interface AdSlotProps {
  /** 광고 영역 변형 */
  variant?: "card" | "banner";
  /** 자리표시 문구 */
  label?: string;
}

/** 지역광고 단가 */
const RATE = "100,000원/주";

/**
 * 지역광고 자리표시 컴포넌트.
 * 인근 매장·서비스가 주 단위로 노출을 구매하는 영역입니다.
 * 실제 운영 시 이 안에 판매된 광고 소재를 삽입하고, "광고" 라벨을 항상 노출합니다.
 */
export function AdSlot({ variant = "card", label = "이 자리에 우리 매장 광고" }: AdSlotProps) {
  if (variant === "banner") {
    return (
      <aside
        aria-label="지역광고"
        className="flex h-24 w-full items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-4 text-slate-500"
      >
        <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-500">
          지역광고
        </span>
        <span className="text-sm">📍 {label}</span>
        <span className="rounded-full bg-brand-100 px-2.5 py-1 text-xs font-extrabold text-brand-700">
          {RATE}
        </span>
      </aside>
    );
  }

  return (
    <aside
      aria-label="지역광고"
      className="relative flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-gradient-to-br from-white to-slate-100 p-6 text-center"
    >
      <span className="absolute left-3 top-3 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-500">
        지역광고
      </span>
      <div className="mb-2 text-3xl">📍</div>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-2 rounded-full bg-brand-100 px-3 py-1 text-sm font-extrabold text-brand-700">
        {RATE}
      </p>
      <p className="mt-2 text-xs text-slate-400">우리 동네 손님에게 노출 · 제휴 문의</p>
    </aside>
  );
}
