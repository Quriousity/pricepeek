"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { CATEGORY_LABEL, formatKRW, formatManWon, getInsight } from "@/lib/data";
import { Sparkline } from "./sparkline";
import { PhoneOptionsModal } from "./phone-options-modal";
import { LaptopOptionsModal } from "./laptop-options-modal";

export function PriceCard({ product }: { product: Product }) {
  const insight = getInsight(product);
  const isPhone = product.category === "phone";
  const [open, setOpen] = useState(false);

  const cardClass =
    "group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-300";

  const inner = (
    <>
      {/* 썸네일 (그라데이션 자리표시 + 절약 배지) */}
      <div className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${product.accent}`}>
        <span className="text-4xl drop-shadow-sm">{isPhone ? "📱" : "💻"}</span>
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2 py-1 text-[11px] font-bold text-slate-700">
          {CATEGORY_LABEL[product.category]}
        </span>
        {insight.savedPercent > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2 py-1 text-[11px] font-extrabold text-white shadow">
            평균가 대비 −{insight.savedPercent}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-slate-400">{product.brand}</p>
        <h3 className="mt-0.5 line-clamp-1 font-bold text-slate-900">{product.name}</h3>
        <p className="text-xs text-slate-500">{product.spec}</p>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] text-slate-400">최저 시세</p>
            <p className="text-lg font-extrabold text-brand-700">{formatManWon(product.bestPrice)}</p>
          </div>
          <div className="h-8 w-24 self-end">
            <Sparkline data={product.trend} direction={insight.direction} className="h-full w-full" />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-[11px] text-slate-400">매장 평균 {formatManWon(product.storeAvg)}</span>
          <span className="text-[11px] font-bold text-brand-600">
            {formatKRW(insight.savedAmount)} 절약
          </span>
        </div>
      </div>
    </>
  );

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cardClass}>
        {inner}
      </button>
      {/* 폰: 통신사/요금제/공기계 선택 · 노트북: 단순 결제 방식 선택 */}
      {isPhone ? (
        <PhoneOptionsModal open={open} onClose={() => setOpen(false)} productName={product.name} />
      ) : (
        <LaptopOptionsModal
          open={open}
          onClose={() => setOpen(false)}
          productName={product.name}
          price={product.bestPrice}
        />
      )}
    </>
  );
}
