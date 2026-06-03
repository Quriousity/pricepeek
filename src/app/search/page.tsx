import Link from "next/link";
import type { Metadata } from "next";
import { SearchBar } from "@/components/search-bar";
import { PriceCard } from "@/components/price-card";
import { InternetCard } from "@/components/internet-card";
import { AdSlot } from "@/components/ad-slot";
import {
  CATEGORY_LABEL,
  getInternetCarriers,
  getProductsByCategory,
  searchProducts,
} from "@/lib/data";
import type { Category, Product } from "@/lib/types";

export const metadata: Metadata = {
  title: "시세 검색 — 값보기",
};

type SearchParams = Promise<{ q?: string; category?: string }>;

// 아직 시세 데이터가 없어 "준비 중"으로 안내하는 카테고리
const COMING_SOON: Record<string, string> = {
  bundle: "인터넷 결합",
};

function resolveResults(q?: string, category?: string): {
  results: Product[];
  heading: string;
  comingSoon?: string;
  internet?: boolean;
} {
  if (q) {
    return { results: searchProducts(q), heading: `"${q}" 검색 결과` };
  }
  if (category === "internet") {
    return { results: [], heading: "인터넷 시세", internet: true };
  }
  if (category && COMING_SOON[category]) {
    return { results: [], heading: `${COMING_SOON[category]} 시세`, comingSoon: COMING_SOON[category] };
  }
  if (category === "phone" || category === "laptop") {
    return {
      results: getProductsByCategory(category as Category),
      heading: `${CATEGORY_LABEL[category as Category]} 전체 시세`,
    };
  }
  return { results: getProductsByCategory(), heading: "전체 시세" };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q, category } = await searchParams;
  const { results, heading, comingSoon, internet } = resolveResults(q, category);
  const carriers = internet ? getInternetCarriers() : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <SearchBar initial={q ?? ""} size="md" />
      </div>

      {/* 카테고리 빠른 필터 */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <FilterChip href="/search" label="전체" active={!q && !category} />
        <FilterChip
          href="/search?category=phone"
          label="📱 스마트폰"
          active={!q && category === "phone"}
        />
        <FilterChip
          href="/search?category=laptop"
          label="💻 노트북"
          active={!q && category === "laptop"}
        />
        <FilterChip
          href="/search?category=internet"
          label="🌐 인터넷"
          active={!q && category === "internet"}
        />
        <FilterChip
          href="/search?category=bundle"
          label="🔗 결합"
          active={!q && category === "bundle"}
        />
      </div>

      <div className="mt-8 flex items-baseline justify-between">
        <h1 className="text-xl font-black text-slate-900 sm:text-2xl">{heading}</h1>
        {!comingSoon && (
          <span className="text-sm text-slate-500">
            {(internet ? carriers.length : results.length)}개 결과
          </span>
        )}
      </div>

      {internet ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {carriers.map((c) => (
            <InternetCard key={c.id} carrier={c} />
          ))}
          <AdSlot label="지역 광고" />
        </div>
      ) : comingSoon ? (
        <ComingSoon category={comingSoon} />
      ) : results.length === 0 ? (
        <EmptyState query={q} />
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p, i) => (
            <div key={p.id} className="contents">
              <PriceCard product={p} />
              {/* 결과 4개마다 광고 카드 자연 삽입 */}
              {(i + 1) % 4 === 0 && i !== results.length - 1 && (
                <AdSlot label="검색 결과 광고" />
              )}
            </div>
          ))}
        </div>
      )}

      <p className="mt-10 text-center text-xs text-slate-400">
        표시되는 가격은 공식 홈페이지 기준 최저가로, 매일 오전 11시에 업데이트되는 참고용
        정보입니다. 최종 가격은 매장에서 직접 확인하세요.
      </p>
    </div>
  );
}

function FilterChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-bold transition ${
        active
          ? "bg-brand-600 text-white"
          : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
      }`}
    >
      {label}
    </Link>
  );
}

function ComingSoon({ category }: { category: string }) {
  return (
    <div className="mt-10 rounded-2xl bg-white p-12 text-center ring-1 ring-slate-200">
      <div className="text-4xl">🧮</div>
      <p className="mt-4 text-lg font-black text-slate-900">조건 계산기 준비중입니다</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        {category} 할인 조건을 한 번에 계산해 드리는 기능을 준비하고 있어요.
        조금만 기다려 주세요.
      </p>
      <div className="mt-5 flex justify-center gap-2">
        <FilterChip href="/search?category=phone" label="📱 스마트폰" active={false} />
        <FilterChip href="/search?category=laptop" label="💻 노트북" active={false} />
      </div>
    </div>
  );
}

function EmptyState({ query }: { query?: string }) {
  return (
    <div className="mt-10 rounded-2xl bg-white p-12 text-center ring-1 ring-slate-200">
      <div className="text-4xl">🔍</div>
      <p className="mt-4 font-bold text-slate-900">
        {query ? `"${query}"에 대한 시세를 찾지 못했어요.` : "검색어를 입력해 주세요."}
      </p>
      <p className="mt-2 text-sm text-slate-500">
        모델명을 다르게 입력하거나 아래 인기 카테고리를 둘러보세요.
      </p>
      <div className="mt-5 flex justify-center gap-2">
        <FilterChip href="/search?category=phone" label="📱 스마트폰" active={false} />
        <FilterChip href="/search?category=laptop" label="💻 노트북" active={false} />
      </div>
    </div>
  );
}
