import type { ScheduleStats } from "@/types/schedule";

type SummaryCardsProps = {
  stats: ScheduleStats;
  todayLabel: string;
};

const cards = [
  { key: "total", label: "전체 일정", accent: "text-slate-900" },
  { key: "completed", label: "완료", accent: "text-emerald-600" },
  { key: "pending", label: "미완료", accent: "text-amber-600" },
  { key: "thisWeekRemaining", label: "이번 주 남은 일정", accent: "text-sky-600" },
] as const;

export function SummaryCards({ stats, todayLabel }: SummaryCardsProps) {
  return (
    <section aria-label="일정 요약">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">오늘</p>
          <h2 className="text-xl font-semibold text-slate-900">{todayLabel}</h2>
        </div>
        <p className="text-sm text-slate-500">2025년 12월 골든래빗 일정</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.key}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className={`mt-1 text-3xl font-semibold tabular-nums ${card.accent}`}>
              {stats[card.key]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
