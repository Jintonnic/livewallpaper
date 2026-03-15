'use client';

import { useState } from 'react';
import { TASK_PRIORITIES } from '@/lib/task-priority';
import { TASK_STATUSES } from '@/lib/task-status';
import type { Task } from '@/types/task';

export function TaskDetailForm({ task, onSaved }: { task: Task; onSaved: (task: Task) => void }) {
  const [form, setForm] = useState(task);

  async function save() {
    const response = await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: form.title,
        description: form.description,
        status: form.status,
        priority: form.priority,
        due_date: form.dueDate,
        assignee: form.assignee,
        project: form.project,
        source: form.source,
        description_format: form.descriptionFormat
      })
    });

    const payload = await response.json();
    if (response.ok) onSaved(payload.data);
  }

  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <input className="w-full rounded border px-3 py-2" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <textarea className="h-32 w-full rounded border px-3 py-2" value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <div className="grid gap-3 md:grid-cols-3">
        <select className="rounded border px-2 py-2" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Task['status'] })}>
          {TASK_STATUSES.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
        </select>
        <select className="rounded border px-2 py-2" value={form.priority || ''} onChange={(e) => setForm({ ...form, priority: (e.target.value || null) as Task['priority'] })}>
          <option value="">Без приоритета</option>
          {TASK_PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
        <input className="rounded border px-2 py-2" type="date" value={form.dueDate ? form.dueDate.slice(0, 10) : ''} onChange={(e) => setForm({ ...form, dueDate: e.target.value ? new Date(e.target.value).toISOString() : null })} />
        <input className="rounded border px-2 py-2" placeholder="Ответственный" value={form.assignee || ''} onChange={(e) => setForm({ ...form, assignee: e.target.value || null })} />
        <input className="rounded border px-2 py-2" placeholder="Проект" value={form.project || ''} onChange={(e) => setForm({ ...form, project: e.target.value || null })} />
        <input className="rounded border px-2 py-2" placeholder="Источник" value={form.source || ''} onChange={(e) => setForm({ ...form, source: e.target.value || null })} />
      </div>
      <button className="rounded bg-slate-900 px-4 py-2 text-white" onClick={() => void save()}>Сохранить</button>
    </div>
  );
}
