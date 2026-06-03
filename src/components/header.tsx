import Link from "next/link";
import { Logo } from "./logo";

const navItemClass =
  "rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="flex items-center gap-1 text-sm font-semibold text-slate-600 sm:gap-2">
          <Link href="/search?category=phone" className={navItemClass}>
            스마트폰
          </Link>
          <Link href="/search?category=laptop" className={navItemClass}>
            노트북
          </Link>
          <Link href="/store" className={navItemClass}>
            매장 안내
          </Link>
        </nav>
      </div>
    </header>
  );
}
