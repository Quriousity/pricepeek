import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetail } from "@/components/product-detail";
import {
  CATEGORY_LABEL,
  formatKRW,
  formatManWon,
  getAllProducts,
  getInsight,
  getProductById,
} from "@/lib/data";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "시세를 찾을 수 없습니다 — 값보기" };
  const insight = getInsight(product);
  return {
    title: `${product.name} 시세 — 매장 평균가 대비 −${insight.savedPercent}% | 값보기`,
    description: `${product.name} (${product.spec}) 최저 시세 ${formatManWon(
      product.bestPrice,
    )}. 매장 평균가 ${formatManWon(product.storeAvg)} 대비 ${formatKRW(
      insight.savedAmount,
    )} 저렴합니다.`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* 브레드크럼 */}
      <nav className="mb-6 flex items-center gap-1 text-xs text-slate-400">
        <Link href="/" className="hover:text-brand-600">홈</Link>
        <span>›</span>
        <Link href={`/search?category=${product.category}`} className="hover:text-brand-600">
          {CATEGORY_LABEL[product.category]}
        </Link>
        <span>›</span>
        <span className="text-slate-600">{product.name}</span>
      </nav>

      <ProductDetail product={product} />
    </div>
  );
}
