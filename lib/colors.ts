const DEPARTMENT_PALETTE = [
  { bg: "bg-sky-100", text: "text-sky-800", dot: "bg-sky-500", border: "border-sky-200" },
  { bg: "bg-violet-100", text: "text-violet-800", dot: "bg-violet-500", border: "border-violet-200" },
  { bg: "bg-emerald-100", text: "text-emerald-800", dot: "bg-emerald-500", border: "border-emerald-200" },
  { bg: "bg-amber-100", text: "text-amber-800", dot: "bg-amber-500", border: "border-amber-200" },
  { bg: "bg-rose-100", text: "text-rose-800", dot: "bg-rose-500", border: "border-rose-200" },
  { bg: "bg-cyan-100", text: "text-cyan-800", dot: "bg-cyan-500", border: "border-cyan-200" },
  { bg: "bg-orange-100", text: "text-orange-800", dot: "bg-orange-500", border: "border-orange-200" },
  { bg: "bg-indigo-100", text: "text-indigo-800", dot: "bg-indigo-500", border: "border-indigo-200" },
  { bg: "bg-lime-100", text: "text-lime-800", dot: "bg-lime-500", border: "border-lime-200" },
  { bg: "bg-fuchsia-100", text: "text-fuchsia-800", dot: "bg-fuchsia-500", border: "border-fuchsia-200" },
  { bg: "bg-teal-100", text: "text-teal-800", dot: "bg-teal-500", border: "border-teal-200" },
  { bg: "bg-pink-100", text: "text-pink-800", dot: "bg-pink-500", border: "border-pink-200" },
  { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500", border: "border-blue-200" },
  { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-500", border: "border-yellow-200" },
  { bg: "bg-purple-100", text: "text-purple-800", dot: "bg-purple-500", border: "border-purple-200" },
] as const;

export type DepartmentColor = (typeof DEPARTMENT_PALETTE)[number];

const departmentColorMap = new Map<string, DepartmentColor>();

export function getDepartmentColor(department: string): DepartmentColor {
  if (!departmentColorMap.has(department)) {
    const index = departmentColorMap.size % DEPARTMENT_PALETTE.length;
    departmentColorMap.set(department, DEPARTMENT_PALETTE[index]);
  }
  return departmentColorMap.get(department)!;
}

export function buildDepartmentColorMap(departments: string[]): Map<string, DepartmentColor> {
  departments.forEach(getDepartmentColor);
  return departmentColorMap;
}
