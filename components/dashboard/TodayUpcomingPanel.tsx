import { Badge } from "@/components/ui/Badge";
import { getDepartmentColor } from "@/lib/colors";
import { formatKoreanDate } from "@/lib/schedule";
import type { ScheduleEvent } from "@/types/schedule";

type TodayUpcomingPanelProps = {
  todayEvents: ScheduleEvent[];
  upcomingEvents: ScheduleEvent[];
  selectedDate: string | null;
  selectedDateEvents: ScheduleEvent[];
  onSelectEvent: (event: ScheduleEvent) => void;
};

function EventRow({
  event,
  onSelectEvent,
}: {
  event: ScheduleEvent;
  onSelectEvent: (event: ScheduleEvent) => void;
}) {
  const color = getDepartmentColor(event.department);

  return (
    <button
      type="button"
      onClick={() => onSelectEvent(event)}
      className="w-full rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-xs tabular-nums text-slate-500">
            {event.time === "종일" ? "종일" : event.time}
          </p>
          <p
            className={`mt-1 text-sm font-semibold text-slate-900 ${
              event.completed ? "line-through opacity-60" : ""
            }`}
          >
            {event.title}
          </p>
        </div>
        <Badge variant={event.completed ? "completed" : "pending"}>
          {event.completed ? "완료" : "미완료"}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${color.bg} ${color.text} ${color.border}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${color.dot}`} />
          {event.department}
        </span>
        {event.notes ? (
          <span className="truncate text-xs text-slate-500">{event.notes}</span>
        ) : null}
      </div>
    </button>
  );
}

function EventSection({
  title,
  events,
  emptyMessage,
  onSelectEvent,
}: {
  title: string;
  events: ScheduleEvent[];
  emptyMessage: string;
  onSelectEvent: (event: ScheduleEvent) => void;
}) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold text-slate-900">{title}</h4>
      {events.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-sm text-slate-500">
          {emptyMessage}
        </p>
      ) : (
        <div className="space-y-2">
          {events.map((event) => (
            <EventRow key={event.id} event={event} onSelectEvent={onSelectEvent} />
          ))}
        </div>
      )}
    </div>
  );
}

export function TodayUpcomingPanel({
  todayEvents,
  upcomingEvents,
  selectedDate,
  selectedDateEvents,
  onSelectEvent,
}: TodayUpcomingPanelProps) {
  return (
    <aside className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <EventSection
          title="오늘의 일정"
          events={todayEvents}
          emptyMessage="오늘 예정된 일정이 없습니다."
          onSelectEvent={onSelectEvent}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <EventSection
          title="다음 7일 일정"
          events={upcomingEvents}
          emptyMessage="다음 7일 내 예정된 일정이 없습니다."
          onSelectEvent={onSelectEvent}
        />
      </section>

      {selectedDate ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <EventSection
            title={`${formatKoreanDate(selectedDate)} 일정`}
            events={selectedDateEvents}
            emptyMessage="선택한 날짜에 일정이 없습니다."
            onSelectEvent={onSelectEvent}
          />
        </section>
      ) : null}
    </aside>
  );
}
