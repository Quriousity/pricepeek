import type { Category, InternetCarrier, PriceInsight, Product } from "./types";

// ─────────────────────────────────────────────────────────────
// 시드 시세 데이터
// 실제 서비스에서는 이 모듈을 외부 시세 API/DB 조회로 교체합니다.
// 모든 페이지는 아래 조회 함수만 사용하므로 교체 시 UI 변경이 없습니다.
// ─────────────────────────────────────────────────────────────

const PRODUCTS: Product[] = [
  {
    id: "iphone-15-128",
    category: "phone",
    brand: "Apple",
    name: "아이폰 15",
    spec: "128GB · 자급제",
    releasePrice: 1250000,
    storeAvg: 1090000,
    bestPrice: 968000,
    trend: [1080000, 1075000, 1060000, 1040000, 1010000, 985000, 968000],
    accent: "from-sky-400 to-indigo-500",
    quotes: [
      { store: "강남 모바일프라자", region: "서울 강남", price: 968000, updatedAt: "2026-06-02" },
      { store: "신도림 폰스토어", region: "서울 구로", price: 989000, updatedAt: "2026-06-01" },
      { store: "부산 서면통신", region: "부산 부산진", price: 1015000, updatedAt: "2026-05-31" },
    ],
  },
  {
    id: "galaxy-s24-256",
    category: "phone",
    brand: "삼성",
    name: "갤럭시 S24",
    spec: "256GB · 자급제",
    releasePrice: 1265000,
    storeAvg: 1040000,
    bestPrice: 879000,
    trend: [1030000, 1010000, 995000, 960000, 930000, 900000, 879000],
    accent: "from-violet-400 to-purple-600",
    quotes: [
      { store: "강변 테크노마트 9층", region: "서울 광진", price: 879000, updatedAt: "2026-06-02" },
      { store: "대구 동성로모바일", region: "대구 중구", price: 905000, updatedAt: "2026-06-01" },
      { store: "온라인 인증점 A", region: "전국", price: 929000, updatedAt: "2026-06-02" },
    ],
  },
  {
    id: "galaxy-s24-ultra-256",
    category: "phone",
    brand: "삼성",
    name: "갤럭시 S24 울트라",
    spec: "256GB · 자급제",
    releasePrice: 1698000,
    storeAvg: 1450000,
    bestPrice: 1289000,
    trend: [1440000, 1430000, 1400000, 1370000, 1340000, 1310000, 1289000],
    accent: "from-amber-400 to-orange-600",
    quotes: [
      { store: "강남 모바일프라자", region: "서울 강남", price: 1289000, updatedAt: "2026-06-02" },
      { store: "신도림 폰스토어", region: "서울 구로", price: 1325000, updatedAt: "2026-06-01" },
      { store: "부산 서면통신", region: "부산 부산진", price: 1360000, updatedAt: "2026-05-30" },
    ],
  },
  {
    id: "iphone-15-pro-256",
    category: "phone",
    brand: "Apple",
    name: "아이폰 15 프로",
    spec: "256GB · 자급제",
    releasePrice: 1700000,
    storeAvg: 1520000,
    bestPrice: 1398000,
    trend: [1510000, 1500000, 1480000, 1460000, 1430000, 1410000, 1398000],
    accent: "from-slate-400 to-slate-700",
    quotes: [
      { store: "강변 테크노마트 9층", region: "서울 광진", price: 1398000, updatedAt: "2026-06-02" },
      { store: "온라인 인증점 B", region: "전국", price: 1429000, updatedAt: "2026-06-02" },
      { store: "대전 둔산 모바일", region: "대전 서구", price: 1455000, updatedAt: "2026-05-31" },
    ],
  },
  {
    id: "macbook-air-m3-13",
    category: "laptop",
    brand: "Apple",
    name: "맥북 에어 M3 13형",
    spec: "8GB · 256GB",
    releasePrice: 1690000,
    storeAvg: 1520000,
    bestPrice: 1359000,
    trend: [1500000, 1490000, 1470000, 1450000, 1410000, 1380000, 1359000],
    accent: "from-zinc-300 to-zinc-500",
    quotes: [
      { store: "용산 전자랜드", region: "서울 용산", price: 1359000, updatedAt: "2026-06-02" },
      { store: "온라인 리셀러 C", region: "전국", price: 1389000, updatedAt: "2026-06-01" },
      { store: "부산 컴퓨터도매", region: "부산 동구", price: 1420000, updatedAt: "2026-05-30" },
    ],
  },
  {
    id: "lg-gram-16-2025",
    category: "laptop",
    brand: "LG",
    name: "LG 그램 16 (2025)",
    spec: "16GB · 512GB · Ultra7",
    releasePrice: 2190000,
    storeAvg: 1850000,
    bestPrice: 1599000,
    trend: [1830000, 1810000, 1770000, 1730000, 1680000, 1630000, 1599000],
    accent: "from-rose-300 to-red-500",
    quotes: [
      { store: "용산 전자랜드", region: "서울 용산", price: 1599000, updatedAt: "2026-06-02" },
      { store: "하이마트 강남점", region: "서울 강남", price: 1659000, updatedAt: "2026-06-01" },
      { store: "온라인 리셀러 C", region: "전국", price: 1689000, updatedAt: "2026-06-02" },
    ],
  },
  {
    id: "galaxy-book4-pro-14",
    category: "laptop",
    brand: "삼성",
    name: "갤럭시 북4 프로 14",
    spec: "16GB · 512GB · Ultra7",
    releasePrice: 2090000,
    storeAvg: 1760000,
    bestPrice: 1529000,
    trend: [1750000, 1730000, 1700000, 1660000, 1610000, 1560000, 1529000],
    accent: "from-teal-300 to-emerald-600",
    quotes: [
      { store: "용산 전자랜드", region: "서울 용산", price: 1529000, updatedAt: "2026-06-02" },
      { store: "대구 컴퓨터존", region: "대구 북구", price: 1579000, updatedAt: "2026-05-31" },
      { store: "하이마트 부산점", region: "부산 해운대", price: 1619000, updatedAt: "2026-06-01" },
    ],
  },
  {
    id: "macbook-pro-14-m4",
    category: "laptop",
    brand: "Apple",
    name: "맥북 프로 14 M4",
    spec: "16GB · 512GB",
    releasePrice: 2390000,
    storeAvg: 2180000,
    bestPrice: 1998000,
    trend: [2160000, 2150000, 2120000, 2090000, 2050000, 2020000, 1998000],
    accent: "from-blue-400 to-cyan-600",
    quotes: [
      { store: "용산 전자랜드", region: "서울 용산", price: 1998000, updatedAt: "2026-06-02" },
      { store: "온라인 리셀러 C", region: "전국", price: 2039000, updatedAt: "2026-06-02" },
      { store: "대전 둔산 컴퓨터", region: "대전 서구", price: 2080000, updatedAt: "2026-05-30" },
    ],
  },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  phone: "스마트폰",
  laptop: "노트북",
};

// ─────────────────────────────────────────────────────────────
// 인터넷 (SK / KT / LG 3사 · 속도별 4종)
// 월 요금은 약정 기준 단독 가입 예시값입니다.
// ─────────────────────────────────────────────────────────────

const SPEED_TIERS = [
  { id: "100m", label: "100Mbps", tier: "스탠다드" },
  { id: "500m", label: "500Mbps", tier: "광랜" },
  { id: "1g", label: "1Gbps", tier: "기가" },
  { id: "2.5g", label: "2.5Gbps", tier: "기가 프리미엄" },
];

const INTERNET: InternetCarrier[] = [
  {
    id: "sk",
    name: "SK브로드밴드",
    short: "SK",
    color: "from-rose-400 to-red-500",
    speeds: [
      { ...SPEED_TIERS[0], monthly: 22000 },
      { ...SPEED_TIERS[1], monthly: 30800 },
      { ...SPEED_TIERS[2], monthly: 38500 },
      { ...SPEED_TIERS[3], monthly: 49500 },
    ],
  },
  {
    id: "kt",
    name: "KT",
    short: "KT",
    color: "from-slate-500 to-slate-700",
    speeds: [
      { ...SPEED_TIERS[0], monthly: 22000 },
      { ...SPEED_TIERS[1], monthly: 31900 },
      { ...SPEED_TIERS[2], monthly: 39600 },
      { ...SPEED_TIERS[3], monthly: 52800 },
    ],
  },
  {
    id: "lg",
    name: "LG U+",
    short: "LG",
    color: "from-pink-400 to-fuchsia-500",
    speeds: [
      { ...SPEED_TIERS[0], monthly: 21450 },
      { ...SPEED_TIERS[1], monthly: 29700 },
      { ...SPEED_TIERS[2], monthly: 37400 },
      { ...SPEED_TIERS[3], monthly: 48400 },
    ],
  },
];

export function getInternetCarriers(): InternetCarrier[] {
  return INTERNET;
}

/** 매장 평균가 대비 파생 지표 계산 */
export function getInsight(product: Product): PriceInsight {
  const savedAmount = product.storeAvg - product.bestPrice;
  const savedPercent = Math.round((savedAmount / product.storeAvg) * 1000) / 10;
  const first = product.trend[0];
  const last = product.trend[product.trend.length - 1];
  const direction: PriceInsight["direction"] =
    last < first ? "down" : last > first ? "up" : "flat";
  return { savedAmount, savedPercent, direction };
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductsByCategory(category?: Category): Product[] {
  if (!category) return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/** 이름·제조사·스펙 기준 단순 검색 */
export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter((p) =>
    [p.name, p.brand, p.spec, CATEGORY_LABEL[p.category]]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

/** 절약률 기준 상위 N개 (핫딜용) */
export function getTopDeals(limit = 4): Product[] {
  return [...PRODUCTS]
    .sort((a, b) => getInsight(b).savedPercent - getInsight(a).savedPercent)
    .slice(0, limit);
}

/** 원화 포맷 */
export function formatKRW(value: number): string {
  return value.toLocaleString("ko-KR") + "원";
}

/** 만원 단위 축약 (예: 96.8만원) */
export function formatManWon(value: number): string {
  const man = value / 10000;
  const text = Number.isInteger(man) ? man.toString() : man.toFixed(1);
  return text + "만원";
}
