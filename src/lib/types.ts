// 값보기(Pricepeek) 도메인 타입 정의

export type Category = "phone" | "laptop";

export interface StoreQuote {
  /** 판매처 이름 (예: 강남 OO모바일) */
  store: string;
  /** 지역 */
  region: string;
  /** 해당 판매처 제시가 (원) */
  price: number;
  /** 갱신 시점 (ISO date) */
  updatedAt: string;
}

export interface Product {
  id: string;
  category: Category;
  /** 제조사 (예: Apple, 삼성) */
  brand: string;
  /** 표시 모델명 */
  name: string;
  /** 용량/스펙 요약 */
  spec: string;
  /** 출시가 (원) */
  releasePrice: number;
  /** 매장 평균가 — 비교 기준선 (원) */
  storeAvg: number;
  /** 현재 확인된 최저 시세 (원) */
  bestPrice: number;
  /** 최근 30일 시세 추이 (오래된 순) */
  trend: number[];
  /** 개별 판매처 견적 */
  quotes: StoreQuote[];
  /** 색상 태그 (썸네일 그라데이션용) */
  accent: string;
}

// ── 인터넷 ──
export interface InternetSpeed {
  id: string;
  /** 표시 속도 (예: 100Mbps) */
  label: string;
  /** 등급명 (예: 기가) */
  tier: string;
  /** 약정 기준 월 요금 (원) */
  monthly: number;
}

export interface InternetCarrier {
  id: string;
  /** 정식 명칭 (예: SK브로드밴드) */
  name: string;
  /** 짧은 표기 (예: SK) */
  short: string;
  /** 썸네일 그라데이션 */
  color: string;
  speeds: InternetSpeed[];
}

/** 시세 카드/상세에서 쓰는 파생 지표 */
export interface PriceInsight {
  /** 매장 평균가 대비 절약액 (원) */
  savedAmount: number;
  /** 매장 평균가 대비 절약률 (%) */
  savedPercent: number;
  /** 추이 방향 */
  direction: "down" | "up" | "flat";
}
