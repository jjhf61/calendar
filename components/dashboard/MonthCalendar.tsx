import { DayCell } from "@/components/dashboard/DayCell";
import { getDepartmentColor } from "@/lib/colors";
import {
  DASHBOARD_MONTH,
  DASHBOARD_YEAR,
  formatMonthTitle,
  getCalendarDays,
  isInDashboardMonth,
  isWeekend,
  toDateKey,
} from "@/lib/schedule";
import type { ScheduleEvent } from "@/types/schedule";

type MonthCalendarProps = {
  eventsByDate: Record<string, ScheduleEvent[]>;
  selectedDate: string | null;
  todayKey: string;
  onSelectDate: (dateKey: string) => void;
  onSelectEvent: (event: ScheduleEvent) => void;
};

const WEEKDAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

export function MonthCalendar({
  eventsByDate,
  selectedDate,
  todayKey,
  onSelectDate,
  onSelectEvent,
}: MonthCalendarProps) {
  const days = getCalendarDays(DASHBOARD_YEAR, DASHBOARD_MONTH);
  const departments = [
    ...new Set(
      Object.values(eventsByDate)
        .flat()
        .map((event) => event.department),
    ),
  ].sort((a, b) => a.localeCompare(b, "ko"));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {formatMonthTitle(DASHBOARD_YEAR, DASHBOARD_MONTH)}
          </h3>
          <p className="text-sm text-slate-500">날짜를 클릭하면 해당일 일정을 확인할 수 있습니다.</p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {departments.map((department) => {
          const color = getDepartmentColor(department);
          return (
            <span
              key={department}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${color.bg} ${color.text} ${color.border}`}
            >
              <span className={`h-2 w-2 rounded-full ${color.dot}`} />
              {department}
            </span>
          );
        })}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {WEEKDAY_LABELS.map((label, index) => (
          <div
            key={label}
            className={`py-2 text-center text-xs font-semibold uppercase tracking-wide ${
              index >= 5 ? "text-rose-500" : "text-slate-500"
            }`}
          >
            {label}
          </div>
        ))}

        {days.map((day) => {
          const dateKey = toDateKey(day);
          return (
            <DayCell
              key={dateKey}
              date={day}
              dateKey={dateKey}
              inMonth={isInDashboardMonth(day, DASHBOARD_YEAR, DASHBOARD_MONTH)}
              isToday={dateKey === todayKey}
              isSelected={selectedDate === dateKey}
              isWeekendDay={isWeekend(day)}
              events={eventsByDate[dateKey] ?? []}
              onSelectDate={onSelectDate}
              onSelectEvent={onSelectEvent}
            />
          );
        })}
      </div>
    </section>
  );
}
