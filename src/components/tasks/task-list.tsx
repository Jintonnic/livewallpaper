'use client';

import { TaskCard } from './task-card';
import type { Task } from '@/types/task';

export function TaskList({ tasks, onRefresh }: { tasks: Task[]; onRefresh: () => Promise<void> }) {
  if (!tasks.length) {
    return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-slate-500">Пока задач нет.</div>;
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onStatusChange={onRefresh} />
      ))}
    </div>
  );
}
