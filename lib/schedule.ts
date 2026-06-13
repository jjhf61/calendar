import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isWithinInterval,
  parse,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ko } from "date-fns/locale";

import rawSchedule from "@/data/schedule.json";
import type {
  ScheduleEvent,
  ScheduleFilters,
  ScheduleStats,
} from "@/types/schedule";

type RawScheduleRow = {
  date: string;
  dayOfWeek: string;
  time: string;
  title: string;
  department: string;
  completed: boolean;
  notes: string;
};

export const DASHBOARD_YEAR = 2025;
export const DASHBOARD_MONTH = 12;

function normalizeDate(rawDate: string): string {
  const parsed = parse(rawDate.replace(/\s/g, ""), "yyyy.M.d", new Date());
  return format(parsed, "yyyy-MM-dd");
}

export function parseEvents(data: RawScheduleRow[] = rawSchedule): ScheduleEvent[] {
  return data.map((row, index) => ({
    id: `event-${index + 1}`,
    date: normalizeDate(row.date),
    dayOfWeek: row.dayOfWeek,
    time: row.time,
    title: row.title,
    department: row.department,
    completed: row.completed,
    notes: row.notes,
  }));
}

export function getAllEvents(): ScheduleEvent[] {
  return sortByTime(parseEvents());
}

export function getDepartments(events: ScheduleEvent[]): string[] {
  return [...new Set(events.map((event) => event.department))].sort((a, b) =>
    a.localeCompare(b, "ko"),
  );
}

export function sortByTime(events: ScheduleEvent[]): ScheduleEvent[] {
  return [...events].sort((a, b) => {
    if (a.time === "종일" && b.time !== "종일") return -1;
    if (a.time !== "종일" && b.time === "종일") return 1;
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });
}

export function filterEvents(
  events: ScheduleEvent[],
  filters: ScheduleFilters,
): ScheduleEvent[] {
  const query = filters.search.trim().toLowerCase();

  return events.filter((event) => {
    if (
      filters.departments.length > 0 &&
      !filters.departments.includes(event.department)
    ) {
      return false;
    }

    if (filters.status === "completed" && !event.completed) return false;
    if (filters.status === "pending" && event.completed) return false;

    if (query) {
      const haystack = `${event.title} ${event.notes} ${event.department}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function groupByDate(
  events: ScheduleEvent[],
): Record<string, ScheduleEvent[]> {
  return events.reduce<Record<string, ScheduleEvent[]>>((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {});
}

export function getStats(
  events: ScheduleEvent[],
  referenceDate: Date = new Date(),
): ScheduleStats {
  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(referenceDate, { weekStartsOn: 1 });

  const thisWeekRemaining = events.filter((event) => {
    const eventDate = parse(event.date, "yyyy-MM-dd", new Date());
    return (
      !event.completed &&
      isWithinInterval(eventDate, { start: weekStart, end: weekEnd })
    );
  }).length;

  return {
    total: events.length,
    completed: events.filter((event) => event.completed).length,
    pending: events.filter((event) => !event.completed).length,
    thisWeekRemaining,
  };
}

export function getTodayEvents(
  events: ScheduleEvent[],
  referenceDate: Date = new Date(),
): ScheduleEvent[] {
  return sortByTime(
    events.filter((event) =>
      isSameDay(parse(event.date, "yyyy-MM-dd", new Date()), referenceDate),
    ),
  );
}

export function getUpcomingEvents(
  events: ScheduleEvent[],
  days = 7,
  referenceDate: Date = new Date(),
): ScheduleEvent[] {
  const endDate = addDays(referenceDate, days);

  return sortByTime(
    events.filter((event) => {
      const eventDate = parse(event.date, "yyyy-MM-dd", new Date());
      return (
        eventDate >= referenceDate &&
        eventDate <= endDate &&
        !isSameDay(eventDate, referenceDate)
      );
    }),
  );
}

export function getEventsForDate(
  events: ScheduleEvent[],
  date: string,
): ScheduleEvent[] {
  return sortByTime(events.filter((event) => event.date === date));
}

export function getCalendarDays(year: number, month: number): Date[] {
  const monthStart = startOfMonth(new Date(year, month - 1, 1));
  const monthEnd = endOfMonth(monthStart);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  return eachDayOfInterval({ start: gridStart, end: gridEnd });
}

export function formatKoreanDate(date: Date | string, pattern = "M월 d일 (EEE)"): string {
  const parsed =
    typeof date === "string"
      ? parse(date, "yyyy-MM-dd", new Date())
      : date;
  return format(parsed, pattern, { locale: ko });
}

export function formatMonthTitle(year: number, month: number): string {
  return format(new Date(year, month - 1, 1), "yyyy년 M월", { locale: ko });
}

export function toDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function isInDashboardMonth(date: Date, year: number, month: number): boolean {
  return date.getFullYear() === year && date.getMonth() === month - 1;
}
