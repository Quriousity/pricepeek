import { Sparkline } from "@/components/sparkline";
import { AdSlot } from "@/components/ad-slot";
import { PriceCard } from "@/components/price-card";
import {
  formatKRW,
  formatManWon,
  getInsight,
  getProductsByCategory,
} from "@/lib/data";
import type { Product } from "@/lib/types";

/**
 * 상품 상세 본문 (브레드크럼/컨테이너 제외).
 * 풀페이지(`/product/[id]`)와 인터셉트 모달에서 공용으로 사용합니다.
 */
export function ProductDetail({
  product,
  showRelated = true,
}: {
  product: Product;
  showRelated?: boolean;
}) {
  const insight = getInsight(product);
  const sortedQuotes = [...product.quotes].sort((a, b) => a.price - b.price);
  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
        {/* 좌: 제품 헤더 + 가격 비교 */}
        <div>
          <div
            className={`flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent}`}
          >
            <span className="text-6xl drop-shadow">
              {product.category === "phone" ? "📱" : "💻"}
            </span>
          </div>

          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-400">{product.brand}</p>
            <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">{product.name}</h1>
            <p className="mt-1 text-slate-500">{product.spec}</p>
          </div>

          {/* 가격 비교 막대 */}
          <div className="mt-6 space-y-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <CompareBar label="출시가" value={product.releasePrice} base={product.releasePrice} tone="slate" />
            <CompareBar label="매장 평균가" value={product.storeAvg} base={product.releasePrice} tone="amber" />
            <CompareBar
              label="값보기 최저 시세"
              value={product.bestPrice}
              base={product.releasePrice}
              tone="brand"
              emphasize
            />
          </div>
        </div>

        {/* 우: 핵심 절약 카드 */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-brand-600 p-6 text-white shadow-sm">
            <p className="text-sm font-medium text-brand-100">매장 평균가 대비</p>
            <p className="mt-1 text-4xl font-black">−{insight.savedPercent}%</p>
            <p className="mt-1 text-brand-100">
              약 <strong className="text-white">{formatKRW(insight.savedAmount)}</strong> 절약
            </p>

            <div className="mt-5 space-y-2 border-t border-white/20 pt-4 text-sm">
              <Row k="최저 시세" v={formatKRW(product.bestPrice)} strong />
              <Row k="매장 평균가" v={formatKRW(product.storeAvg)} muted />
              <Row k="출시가" v={formatKRW(product.releasePrice)} muted />
            </div>
          </div>

          {/* 시세 추이 */}
          <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-900">최근 시세 추이</p>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  insight.direction === "down"
                    ? "bg-brand-100 text-brand-700"
                    : insight.direction === "up"
                      ? "bg-rose-100 text-rose-600"
                      : "bg-slate-100 text-slate-500"
                }`}
              >
                {insight.direction === "down"
                  ? "하락세 ▼"
                  : insight.direction === "up"
                    ? "상승세 ▲"
                    : "보합"}
              </span>
            </div>
            <div className="mt-3 h-16 w-full">
              <Sparkline data={product.trend} direction={insight.direction} className="h-full w-full" />
            </div>
            <p className="mt-2 text-xs text-slate-400">최근 약 30일 기준 추정 추이</p>
          </div>
        </div>
      </div>

      {/* 판매처별 견적 */}
      <section className="mt-10">
        <h2 className="text-lg font-black text-slate-900">판매처별 시세 비교</h2>
        <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-slate-200">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">판매처</th>
                <th className="px-4 py-3 font-semibold">지역</th>
                <th className="px-4 py-3 text-right font-semibold">제시 시세</th>
                <th className="px-4 py-3 text-right font-semibold">갱신일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {sortedQuotes.map((quote, i) => (
                <tr key={`${quote.store}-${i}`} className={i === 0 ? "bg-brand-50/60" : ""}>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {quote.store}
                    {i === 0 && (
                      <span className="ml-2 rounded bg-brand-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        최저
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{quote.region}</td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">{formatKRW(quote.price)}</td>
                  <td className="px-4 py-3 text-right text-slate-400">{quote.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 광고 */}
      <div className="mt-8">
        <AdSlot variant="banner" label="이 모델 관련 제휴 매장 / 액세서리 광고" />
      </div>

      {/* 참고용 면책 */}
      <section className="mt-8 rounded-2xl bg-amber-50 p-5 text-sm leading-relaxed text-amber-800 ring-1 ring-amber-200">
        <strong className="font-bold">⚠️ 참고용 안내</strong> — 위 가격은 공식 홈페이지 기준
        최저가로 매일 오전 11시에 업데이트되는 참고용 정보입니다. 통신사 가입 조건, 부가 서비스,
        재고 상황에 따라 실제 가격이 달라질 수 있으니 방문 전 매장에 직접 확인하세요.
        값보기는 거래의 당사자가 아닙니다.
      </section>

      {/* 관련 시세 */}
      {showRelated && related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-black text-slate-900">같은 카테고리 다른 시세</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <PriceCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function CompareBar({
  label,
  value,
  base,
  tone,
  emphasize,
}: {
  label: string;
  value: number;
  base: number;
  tone: "slate" | "amber" | "brand";
  emphasize?: boolean;
}) {
  const pct = Math.round((value / base) * 100);
  const barColor =
    tone === "brand" ? "bg-brand-500" : tone === "amber" ? "bg-amber-400" : "bg-slate-300";
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className={emphasize ? "font-bold text-slate-900" : "text-slate-500"}>{label}</span>
        <span className={emphasize ? "font-black text-brand-700" : "font-semibold text-slate-700"}>
          {formatManWon(value)}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Row({
  k,
  v,
  strong,
  muted,
}: {
  k: string;
  v: string;
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? "text-brand-200" : "text-brand-100"}>{k}</span>
      <span className={strong ? "text-lg font-black text-white" : "font-medium text-white/90"}>{v}</span>
    </div>
  );
}
