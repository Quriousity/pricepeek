import Link from "next/link";
import { SearchBar } from "@/components/search-bar";
import { PriceCard } from "@/components/price-card";
import { AdSlot } from "@/components/ad-slot";
import {
  getInsight,
  getProductsByCategory,
  getTopDeals,
} from "@/lib/data";

export default function Home() {
  const topDeals = getTopDeals(4);
  const phones = getProductsByCategory("phone").slice(0, 3);
  const laptops = getProductsByCategory("laptop").slice(0, 3);

  // 핫딜 중 가장 절약률 높은 항목으로 히어로 카피 구성
  const headline = topDeals[0];
  const headlineInsight = headline ? getInsight(headline) : null;

  return (
    <div>
      {/* ───────── 히어로 ───────── */}
      <section className="bg-gradient-to-b from-brand-50 to-background">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
            🏷️ 사기 전에 값부터 본다
          </span>
          <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
            매장 가기 전에,
            <br className="sm:hidden" /> 시세부터 <span className="text-brand-600">값보기</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            매장에 방문하기 전, <strong className="font-bold text-slate-800">공식 홈페이지 기준 최저가</strong>를
            <br className="hidden sm:block" /> 먼저 확인하세요. 가입 없이 바로 검색.
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <SearchBar size="lg" />
          </div>

          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
            🕚 가격은 매일 오전 11시에 업데이트됩니다
          </p>

          {headline && headlineInsight && (
            <p className="mt-4 text-sm text-slate-500">
              지금 가장 핫한 시세:{" "}
              <Link
                href={`/product/${headline.id}`}
                className="font-bold text-brand-700 hover:underline"
              >
                {headline.name}
              </Link>{" "}
              매장 평균가 대비{" "}
              <strong className="text-brand-700">−{headlineInsight.savedPercent}%</strong>
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* ───────── 신뢰 지표 ───────── */}
        <section className="-mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:gap-6">
          <Stat value={`${getProductsByCategory().length}종`} label="추적 중인 모델" />
          <Stat value="3곳+" label="모델별 비교 판매처" />
          <Stat value="매일" label="시세 갱신" />
        </section>

        {/* ───────── 오늘의 핫딜 ───────── */}
        <Section title="🔥 오늘의 핫딜" desc="매장 평균가 대비 절약률이 가장 높은 시세">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topDeals.map((p) => (
              <PriceCard key={p.id} product={p} />
            ))}
          </div>
        </Section>

        {/* 광고 배너 */}
        <div className="mt-6">
          <AdSlot variant="banner" label="여기에 제휴 매장 / 통신사 프로모션 노출" />
        </div>

        {/* ───────── 스마트폰 시세 ───────── */}
        <Section title="📱 스마트폰 시세" href="/search?category=phone" desc="인기 모델 최저 시세 한눈에">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {phones.map((p) => (
              <PriceCard key={p.id} product={p} />
            ))}
            {/* 카드 사이 광고 슬롯 */}
            <AdSlot label="스마트폰 카테고리 광고" />
          </div>
        </Section>

        {/* ───────── 노트북 시세 ───────── */}
        <Section title="💻 노트북 시세" href="/search?category=laptop" desc="가성비 노트북 시세 비교">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {laptops.map((p) => (
              <PriceCard key={p.id} product={p} />
            ))}
            <AdSlot label="노트북 카테고리 광고" />
          </div>
        </Section>

        {/* ───────── 신뢰/면책 안내 ───────── */}
        <section className="my-14 rounded-2xl bg-slate-900 p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-black sm:text-3xl">공식 홈페이지 기준 최저가</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            값보기는 각 브랜드 공식 홈페이지의 최저가를 모아 보여드립니다. 가격은 매일 오전
            11시에 업데이트되며, 모두 참고용입니다. 최종 가격은 매장에서 직접 확인하세요.
          </p>
          <Link
            href="/store"
            className="mt-6 inline-block rounded-xl bg-brand-500 px-6 py-3 font-bold text-white transition hover:bg-brand-400"
          >
            매장 안내 보기 →
          </Link>
        </section>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-xl font-black text-brand-600 sm:text-2xl">{value}</p>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">{label}</p>
    </div>
  );
}

function Section({
  title,
  desc,
  href,
  children,
}: {
  title: string;
  desc?: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 sm:text-2xl">{title}</h2>
          {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
        </div>
        {href && (
          <Link href={href} className="shrink-0 text-sm font-bold text-brand-600 hover:underline">
            전체 보기 →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
