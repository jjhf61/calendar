export type ScheduleEvent = {
  id: string;
  date: string;
  dayOfWeek: string;
  time: string;
  title: string;
  department: string;
  completed: boolean;
  notes: string;
};

export type ScheduleFilters = {
  departments: string[];
  status: "all" | "completed" | "pending";
  search: string;
};

export type ScheduleStats = {
  total: number;
  completed: number;
  pending: number;
  thisWeekRemaining: number;
};

export type ViewMode = "calendar" | "list";
