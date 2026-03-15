'use client';

import Link from 'next/link';
import { TASK_STATUSES } from '@/lib/task-status';
import { formatDate } from '@/lib/utils';
import type { Task } from '@/types/task';

export function TaskCard({ task, onStatusChange }: { task: Task; onStatusChange: () => Promise<void> }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-start justify-between gap-2">
        <Link href={`/tasks/${task.id}`} className="font-medium hover:underline">
          {task.title}
        </Link>
        <select
          className="rounded border border-slate-300 px-2 py-1 text-sm"
          value={task.status}
          onChange={async (e) => {
            await fetch(`/api/tasks/${task.id}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ status: e.target.value })
            });
            await onStatusChange();
          }}
        >
          {TASK_STATUSES.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>
      <div className="text-sm text-slate-600">Срок: {formatDate(task.dueDate)}</div>
      <div className="text-sm text-slate-600">Ответственный: {task.assignee || '—'}</div>
      <div className="mt-2 text-xs text-slate-500">Вложений: {task.attachments?.length || 0}</div>
    </article>
  );
}
