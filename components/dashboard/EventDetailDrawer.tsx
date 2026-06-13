"use client";

import { Badge } from "@/components/ui/Badge";
import { getDepartmentColor } from "@/lib/colors";
import { formatKoreanDate } from "@/lib/schedule";
import type { ScheduleEvent } from "@/types/schedule";

type EventDetailDrawerProps = {
  event: ScheduleEvent | null;
  onClose: () => void;
};

export function EventDetailDrawer({ event, onClose }: EventDetailDrawerProps) {
  if (!event) return null;

  const color = getDepartmentColor(event.department);

  return (
    <>
      <button
        type="button"
        aria-label="일정 상세 닫기"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-detail-title"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 id="event-detail-title" className="text-lg font-semibold text-slate-900">
            일정 상세
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            닫기
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <div>
            <Badge variant={event.completed ? "completed" : "pending"}>
              {event.completed ? "완료" : "미완료"}
            </Badge>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">{event.title}</h3>
          </div>

          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                날짜
              </dt>
              <dd className="mt-1 text-sm text-slate-900">
                {formatKoreanDate(event.date)} ({event.dayOfWeek})
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                시간
              </dt>
              <dd className="mt-1 font-mono text-sm tabular-nums text-slate-900">
                {event.time === "종일" ? "종일 일정" : event.time}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                담당 부서
              </dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm ${color.bg} ${color.text} ${color.border}`}
                >
                  <span className={`h-2 w-2 rounded-full ${color.dot}`} />
                  {event.department}
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                비고
              </dt>
              <dd className="mt-1 text-sm text-slate-700">
                {event.notes || "비고 없음"}
              </dd>
            </div>
          </dl>
        </div>
      </aside>
    </>
  );
}
