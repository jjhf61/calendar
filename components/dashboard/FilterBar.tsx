"use client";

import { Chip } from "@/components/ui/Chip";
import { getDepartmentColor } from "@/lib/colors";
import type { ScheduleFilters } from "@/types/schedule";

type FilterBarProps = {
  departments: string[];
  filters: ScheduleFilters;
  viewMode: "calendar" | "list";
  onFiltersChange: (filters: ScheduleFilters) => void;
  onViewModeChange: (mode: "calendar" | "list") => void;
};

const statusOptions = [
  { value: "all", label: "전체" },
  { value: "completed", label: "완료" },
  { value: "pending", label: "미완료" },
] as const;

export function FilterBar({
  departments,
  filters,
  viewMode,
  onFiltersChange,
  onViewModeChange,
}: FilterBarProps) {
  const toggleDepartment = (department: string) => {
    const next = filters.departments.includes(department)
      ? filters.departments.filter((item) => item !== department)
      : [...filters.departments, department];

    onFiltersChange({ ...filters, departments: next });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex-1 space-y-4">
          <div>
            <label htmlFor="search" className="mb-2 block text-sm font-medium text-slate-700">
              검색
            </label>
            <input
              id="search"
              type="search"
              value={filters.search}
              onChange={(event) =>
                onFiltersChange({ ...filters, search: event.target.value })
              }
              placeholder="일정, 부서, 비고 검색"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-slate-300 focus:ring-2"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">진행 상태</p>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  selected={filters.status === option.value}
                  onClick={() =>
                    onFiltersChange({ ...filters, status: option.value })
                  }
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-700">부서 필터</p>
              {filters.departments.length > 0 ? (
                <button
                  type="button"
                  onClick={() => onFiltersChange({ ...filters, departments: [] })}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  초기화
                </button>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map((department) => {
                const color = getDepartmentColor(department);
                return (
                  <Chip
                    key={department}
                    label={department}
                    selected={filters.departments.includes(department)}
                    dotClassName={color.dot}
                    onClick={() => toggleDepartment(department)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 rounded-xl border border-slate-200 p-1">
          <button
            type="button"
            onClick={() => onViewModeChange("calendar")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              viewMode === "calendar"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            캘린더
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              viewMode === "list"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            리스트
          </button>
        </div>
      </div>
    </section>
  );
}
