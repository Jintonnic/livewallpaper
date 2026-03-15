'use client';

import { useEffect, useMemo, useState } from 'react';
import { TaskList } from '@/components/tasks/task-list';
import { TaskQuickAdd } from '@/components/tasks/task-quick-add';
import { TaskStatusTabs } from '@/components/tasks/task-status-tabs';
import type { Task, TaskStatus } from '@/types/task';

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<TaskStatus | 'all'>('all');
  const [loadError, setLoadError] = useState<string | null>(null);

  async function loadTasks() {
    const response = await fetch('/api/tasks', { cache: 'no-store' });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      setLoadError(payload?.error?.message ?? 'Не удалось загрузить задачи');
      return;
    }

    setLoadError(null);
    setTasks(payload?.data || []);
  }

  useEffect(() => {
    void loadTasks();
  }, []);

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      const statusMatch = status === 'all' || task.status === status;
      const searchMatch = task.title.toLowerCase().includes(query.toLowerCase());
      return statusMatch && searchMatch;
    });
  }, [query, status, tasks]);

  return (
    <div>
      <header className="mb-6">
        <h1 className="mb-3 text-2xl font-semibold">Личный менеджер задач (MVP)</h1>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Поиск по задачам"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      <TaskQuickAdd onCreated={loadTasks} />
      {loadError ? <p className="mb-3 text-sm text-red-600">{loadError}</p> : null}
      <TaskStatusTabs active={status} onChange={setStatus} />
      <TaskList tasks={filtered} onRefresh={loadTasks} />
    </div>
  );
}
