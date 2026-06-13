"use client";

import { useMemo, useState } from "react";

import { EventDetailDrawer } from "@/components/dashboard/EventDetailDrawer";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { MonthCalendar } from "@/components/dashboard/MonthCalendar";
import { ScheduleListView } from "@/components/dashboard/ScheduleListView";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { TodayUpcomingPanel } from "@/components/dashboard/TodayUpcomingPanel";
import { buildDepartmentColorMap } from "@/lib/colors";
import {
  DASHBOARD_MONTH,
  DASHBOARD_YEAR,
  filterEvents,
  formatKoreanDate,
  getAllEvents,
  getDepartments,
  getEventsForDate,
  getStats,
  getTodayEvents,
  getUpcomingEvents,
  groupByDate,
  toDateKey,
} from "@/lib/schedule";
import type { ScheduleEvent, ScheduleFilters, ViewMode } from "@/types/schedule";

const initialFilters: ScheduleFilters = {
  departments: [],
  status: "all",
  search: "",
};

export function Dashboard() {
  const allEvents = useMemo(() => getAllEvents(), []);
  const departments = useMemo(() => getDepartments(allEvents), [allEvents]);
  const referenceDate = useMemo(() => {
    const now = new Date();
    if (now.getFullYear() === DASHBOARD_YEAR && now.getMonth() === DASHBOARD_MONTH - 1) {
      return now;
    }
    return new Date(`${DASHBOARD_YEAR}-${String(DASHBOARD_MONTH).padStart(2, "0")}-15`);
  }, []);
  const todayKey = useMemo(() => toDateKey(referenceDate), [referenceDate]);

  const [filters, setFilters] = useState<ScheduleFilters>(initialFilters);
  const [viewMode, setViewMode] = useState<ViewMode>("calendar");
  const [selectedDate, setSelectedDate] = useState<string | null>(todayKey);
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);

  buildDepartmentColorMap(departments);

  const filteredEvents = useMemo(
    () => filterEvents(allEvents, filters),
    [allEvents, filters],
  );

  const stats = useMemo(
    () => getStats(filteredEvents, referenceDate),
    [filteredEvents, referenceDate],
  );

  const eventsByDate = useMemo(
    () => groupByDate(filteredEvents),
    [filteredEvents],
  );

  const todayEvents = useMemo(
    () => getTodayEvents(filteredEvents, referenceDate),
    [filteredEvents, referenceDate],
  );

  const upcomingEvents = useMemo(
    () => getUpcomingEvents(filteredEvents, 7, referenceDate),
    [filteredEvents, referenceDate],
  );

  const selectedDateEvents = useMemo(
    () => (selectedDate ? getEventsForDate(filteredEvents, selectedDate) : []),
    [filteredEvents, selectedDate],
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-amber-600">Golden Rabbit</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            2025년 12월 일정 대시보드
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            월간 캘린더, 오늘 일정, 다가오는 일정을 한 화면에서 확인할 수 있습니다.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards
          stats={stats}
          todayLabel={formatKoreanDate(referenceDate, "yyyy년 M월 d일 (EEE)")}
        />

        <FilterBar
          departments={departments}
          filters={filters}
          viewMode={viewMode}
          onFiltersChange={setFilters}
          onViewModeChange={setViewMode}
        />

        {viewMode === "calendar" ? (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
            <MonthCalendar
              eventsByDate={eventsByDate}
              selectedDate={selectedDate}
              todayKey={todayKey}
              onSelectDate={setSelectedDate}
              onSelectEvent={setSelectedEvent}
            />
            <TodayUpcomingPanel
              todayEvents={todayEvents}
              upcomingEvents={upcomingEvents}
              selectedDate={selectedDate}
              selectedDateEvents={selectedDateEvents}
              onSelectEvent={setSelectedEvent}
            />
          </div>
        ) : (
          <ScheduleListView
            events={filteredEvents}
            onSelectEvent={setSelectedEvent}
          />
        )}
      </main>

      <EventDetailDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
