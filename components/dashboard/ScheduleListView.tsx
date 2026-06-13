import { Badge } from "@/components/ui/Badge";
import { getDepartmentColor } from "@/lib/colors";
import { formatKoreanDate, sortByTime } from "@/lib/schedule";
import type { ScheduleEvent } from "@/types/schedule";

type ScheduleListViewProps = {
  events: ScheduleEvent[];
  onSelectEvent: (event: ScheduleEvent) => void;
};

export function ScheduleListView({ events, onSelectEvent }: ScheduleListViewProps) {
  const grouped = sortByTime(events).reduce<Record<string, ScheduleEvent[]>>((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort();

  if (dates.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-slate-500">조건에 맞는 일정이 없습니다.</p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {dates.map((date) => (
        <div
          key={date}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
            <h3 className="text-sm font-semibold text-slate-900">
              {formatKoreanDate(date)}
            </h3>
            <p className="text-xs text-slate-500">{grouped[date].length}건</p>
          </div>

          <div className="divide-y divide-slate-100">
            {grouped[date].map((event) => {
              const color = getDepartmentColor(event.department);
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => onSelectEvent(event)}
                  className="flex w-full flex-col gap-2 px-4 py-3 text-left transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm tabular-nums text-slate-600">
                        {event.time === "종일" ? "종일" : event.time}
                      </span>
                      <Badge variant={event.completed ? "completed" : "pending"}>
                        {event.completed ? "완료" : "미완료"}
                      </Badge>
                    </div>
                    <p
                      className={`mt-1 text-base font-semibold text-slate-900 ${
                        event.completed ? "line-through opacity-60" : ""
                      }`}
                    >
                      {event.title}
                    </p>
                    {event.notes ? (
                      <p className="mt-1 text-sm text-slate-500">{event.notes}</p>
                    ) : null}
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs ${color.bg} ${color.text} ${color.border}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${color.dot}`} />
                    {event.department}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
