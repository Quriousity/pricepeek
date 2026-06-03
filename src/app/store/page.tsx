import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "매장 안내 — 값보기",
  description:
    "값보기 오프라인 매장 안내. 서울 관악구 은천로 110. 시세 확인 후 직접 방문해 상담받으세요.",
};

const ADDRESS = "서울 관악구 은천로 110";

const HOURS = [
  { day: "평일 (월–금)", time: "10:00 – 20:00" },
  { day: "토요일", time: "10:00 – 18:00" },
  { day: "일요일·공휴일", time: "휴무" },
];

const SERVICES = [
  { icon: "📱", title: "스마트폰 상담·개통", desc: "자급제·통신사 조건 비교 후 현장 개통" },
  { icon: "💻", title: "노트북 상담", desc: "용도별 추천과 현장 시연" },
  { icon: "🔁", title: "기존 단말 보상", desc: "쓰던 폰·노트북 매입 상담" },
  { icon: "🧾", title: "시세 검증", desc: "값보기 표시 시세와 현장가 비교 안내" },
];

export default function StorePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {/* 헤더 */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
          📍 오프라인 매장
        </span>
        <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">값보기 관악점</h1>
        <p className="mt-3 text-slate-600">
          온라인에서 시세를 확인하고, 매장에서 직접 보고 상담받으세요.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* 지도 자리표시 */}
        <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
          <div className="relative flex h-72 items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100">
            {/* 단순 격자 + 핀으로 지도 느낌 */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <div className="relative flex flex-col items-center">
              <span className="text-4xl drop-shadow">📍</span>
              <span className="mt-1 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-slate-700 shadow">
                값보기 관악점
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 bg-white p-4">
            <p className="text-sm text-slate-500">지도는 예시 표시입니다.</p>
            <a
              href={`https://map.naver.com/v5/search/${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-lg bg-brand-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              지도에서 길찾기 →
            </a>
          </div>
        </div>

        {/* 매장 정보 */}
        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <InfoRow icon="🏠" label="주소">
            <p className="font-bold text-slate-900">{ADDRESS}</p>
            <p className="text-sm text-slate-500">2호선 봉천역 도보 6분</p>
          </InfoRow>
          <InfoRow icon="📞" label="전화">
            <a href="tel:027770110" className="font-bold text-brand-700 hover:underline">
              02-777-0110
            </a>
          </InfoRow>
          <InfoRow icon="🕘" label="영업시간">
            <ul className="space-y-1">
              {HOURS.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-500">{h.day}</span>
                  <span
                    className={`font-semibold ${
                      h.time === "휴무" ? "text-rose-500" : "text-slate-900"
                    }`}
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </InfoRow>
          <InfoRow icon="🚇" label="오시는 길" last>
            <p className="text-sm text-slate-600">
              서울지하철 2호선 <strong>봉천역 2번 출구</strong>에서 은천로 방향 도보 약 6분.
              건물 앞 공영주차장 이용 가능.
            </p>
          </InfoRow>
        </div>
      </div>

      {/* 매장 서비스 */}
      <section className="mt-12">
        <h2 className="text-xl font-black text-slate-900">매장에서 가능한 것</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
              <div className="text-3xl">{s.icon}</div>
              <h3 className="mt-3 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 면책 */}
      <section className="mt-10 rounded-2xl bg-amber-50 p-5 text-sm leading-relaxed text-amber-800 ring-1 ring-amber-200">
        <strong className="font-bold">참고용 안내</strong> · 매장 정보·영업시간은 예시이며 사정에
        따라 변동될 수 있습니다. 방문 전 전화로 재고와 영업 여부를 확인하시면 좋습니다. 값보기에
        표시되는 가격은 공식 홈페이지 기준 최저가(매일 오전 11시 업데이트)로, 현장 상담가와 다를
        수 있습니다.
      </section>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  children,
  last,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div className={`flex gap-3 py-4 ${last ? "" : "border-b border-slate-100"}`}>
      <span className="mt-0.5 text-xl">{icon}</span>
      <div className="flex-1">
        <p className="mb-1 text-xs font-bold text-slate-400">{label}</p>
        {children}
      </div>
    </div>
  );
}
