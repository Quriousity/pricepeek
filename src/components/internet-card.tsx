"use client";

import { useState } from "react";
import type { InternetCarrier } from "@/lib/types";
import { InternetOptionsModal } from "./internet-options-modal";

const won = (n: number) => n.toLocaleString("ko-KR");

export function InternetCard({ carrier }: { carrier: InternetCarrier }) {
  const [open, setOpen] = useState(false);
  const from = Math.min(...carrier.speeds.map((s) => s.monthly));
  const top = carrier.speeds[carrier.speeds.length - 1];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-300"
      >
        {/* 썸네일 */}
        <div className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${carrier.color}`}>
          <span className="text-3xl font-black text-white drop-shadow">{carrier.short}</span>
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2 py-1 text-[11px] font-bold text-slate-700">
            인터넷
          </span>
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2 py-1 text-[11px] font-extrabold text-white shadow">
            최대 {top.label}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="font-bold text-slate-900">{carrier.name}</h3>
          <p className="text-xs text-slate-500">속도별 {carrier.speeds.length}종 · 약정 기준</p>

          <div className="mt-3">
            <p className="text-[11px] text-slate-400">월 최저</p>
            <p className="text-lg font-extrabold text-brand-700">월 {won(from)}원~</p>
          </div>

          <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-3">
            {carrier.speeds.map((s) => (
              <span
                key={s.id}
                className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500"
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </button>
      <InternetOptionsModal open={open} onClose={() => setOpen(false)} carrier={carrier} />
    </>
  );
}
