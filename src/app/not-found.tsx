import Link from "next/link";
import { SearchBar } from "@/components/search-bar";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <div className="text-5xl">🏷️</div>
      <h1 className="mt-4 text-2xl font-black text-slate-900">
        찾으시는 시세가 없어요
      </h1>
      <p className="mt-2 text-slate-500">
        주소가 바뀌었거나 아직 추적하지 않는 모델일 수 있어요. 다시 검색해 보세요.
      </p>
      <div className="mt-6 w-full max-w-lg">
        <SearchBar size="md" />
      </div>
      <Link href="/" className="mt-6 text-sm font-bold text-brand-600 hover:underline">
        ← 홈으로 돌아가기
      </Link>
    </div>
  );
}
