import { getDepartmentColor } from "@/lib/colors";
import type { ScheduleEvent } from "@/types/schedule";

type DayCellProps = {
  date: Date;
  dateKey: string;
  inMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isWeekendDay: boolean;
  events: ScheduleEvent[];
  onSelectDate: (dateKey: string) => void;
  onSelectEvent: (event: ScheduleEvent) => void;
};

const PREVIEW_LIMIT = 2;

export function DayCell({
  date,
  dateKey,
  inMonth,
  isToday,
  isSelected,
  isWeekendDay,
  events,
  onSelectDate,
  onSelectEvent,
}: DayCellProps) {
  const previewEvents = events.slice(0, PREVIEW_LIMIT);
  const hiddenCount = Math.max(events.length - PREVIEW_LIMIT, 0);

  return (
    <button
      type="button"
      onClick={() => onSelectDate(dateKey)}
      className={`min-h-28 rounded-xl border p-2 text-left transition-colors ${
        inMonth ? "bg-white" : "bg-slate-50/80"
      } ${
        isSelected
          ? "border-slate-900 ring-2 ring-slate-900/10"
          : "border-slate-200 hover:border-slate-300"
      } ${isToday ? "shadow-[inset_0_0_0_2px_rgba(14,165,233,0.35)]" : ""} ${
        isWeekendDay && inMonth ? "bg-slate-50" : ""
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold tabular-nums ${
            isToday
              ? "bg-sky-500 text-white"
              : inMonth
                ? "text-slate-900"
                : "text-slate-400"
          }`}
        >
          {date.getDate()}
        </span>
        {events.length > 0 ? (
          <span className="text-xs font-medium text-slate-500">{events.length}건</span>
        ) : null}
      </div>

      <div className="space-y-1">
        {previewEvents.map((event) => {
          const color = getDepartmentColor(event.department);
          return (
            <div
              key={event.id}
              role="button"
              tabIndex={0}
              onClick={(clickEvent) => {
                clickEvent.stopPropagation();
                onSelectEvent(event);
              }}
              onKeyDown={(keyEvent) => {
                if (keyEvent.key === "Enter" || keyEvent.key === " ") {
                  keyEvent.preventDefault();
                  keyEvent.stopPropagation();
                  onSelectEvent(event);
                }
              }}
              className={`truncate rounded-md border px-1.5 py-1 text-xs ${
                event.completed
                  ? "opacity-60 line-through"
                  : "font-medium"
              } ${color.bg} ${color.text} ${color.border}`}
            >
              <span className="mr-1 font-mono tabular-nums">
                {event.time === "종일" ? "종일" : event.time}
              </span>
              {event.title}
            </div>
          );
        })}

        {hiddenCount > 0 ? (
          <p className="text-xs font-medium text-slate-500">+{hiddenCount} 더보기</p>
        ) : null}

        {events.length === 0 && inMonth ? (
          <p className="text-xs text-slate-300">일정 없음</p>
        ) : null}
      </div>
    </button>
  );
}
