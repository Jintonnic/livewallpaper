'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { TaskAttachments } from '@/components/tasks/task-attachments';
import { TaskDetailForm } from '@/components/tasks/task-detail-form';
import type { Task } from '@/types/task';

export default function TaskPage({ params }: { params: { id: string } }) {
  const [task, setTask] = useState<Task | null>(null);

  async function loadTask() {
    const response = await fetch(`/api/tasks/${params.id}`, { cache: 'no-store' });
    const payload = await response.json();
    setTask(payload.data || null);
  }

  useEffect(() => {
    void loadTask();
  }, [params.id]);

  if (!task) return <div>Загрузка...</div>;

  return (
    <div className="space-y-4">
      <Link href="/" className="text-blue-700 hover:underline">← К списку</Link>
      <TaskDetailForm task={task} onSaved={setTask} />
      <TaskAttachments taskId={task.id} attachments={task.attachments || []} onChanged={loadTask} />
      <button
        className="rounded border border-red-300 px-4 py-2 text-red-700"
        onClick={async () => {
          await fetch(`/api/tasks/${task.id}`, { method: 'DELETE' });
          window.location.href = '/';
        }}
      >
        Удалить задачу
      </button>
    </div>
  );
}
