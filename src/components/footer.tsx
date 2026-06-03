import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-black text-slate-900">값보기 · Pricepeek</p>
            <p className="mt-2 text-sm text-slate-500">
              사기 전에 값부터 본다. 매장 방문 전 폰·노트북 시세를 미리 확인하고
              매장 평균가 대비 얼마나 저렴한지 비교해 보세요.
            </p>
          </div>
          <nav className="flex gap-12 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-bold text-slate-900">둘러보기</span>
              <Link href="/search?category=phone" className="text-slate-500 hover:text-brand-600">
                스마트폰 시세
              </Link>
              <Link href="/search?category=laptop" className="text-slate-500 hover:text-brand-600">
                노트북 시세
              </Link>
              <Link href="/store" className="text-slate-500 hover:text-brand-600">
                매장 안내
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-bold text-slate-900">안내</span>
              <span className="text-slate-400">제휴 문의</span>
            </div>
          </nav>
        </div>

        <div className="mt-8 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-800 ring-1 ring-amber-200">
          <strong className="font-bold">참고용 안내</strong> · 값보기에서 제공하는 모든 가격은
          각 브랜드 공식 홈페이지 기준 <strong>최저가</strong>로 매일 오전 11시에 업데이트되는
          참고용 정보이며, 실제 구매가와 다를 수 있습니다. 최종 가격·재고·조건은 반드시 해당
          매장에서 직접 확인하세요. 값보기는 거래의 당사자가 아니며 거래 결과에 대해 책임지지 않습니다.
        </div>

        <p className="mt-6 text-xs text-slate-400">
          © {2026} 값보기(Pricepeek). 모든 시세 데이터는 데모용 예시입니다.
        </p>
      </div>
    </footer>
  );
}
