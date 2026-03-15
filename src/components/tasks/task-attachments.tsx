'use client';

import { useRef } from 'react';
import { formatDate } from '@/lib/utils';
import type { Attachment } from '@/types/task';

export function TaskAttachments({
  taskId,
  attachments,
  onChanged
}: {
  taskId: string;
  attachments: Attachment[];
  onChanged: () => Promise<void>;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    const form = new FormData();
    form.append('file', file);
    await fetch(`/api/tasks/${taskId}/attachments`, { method: 'POST', body: form });
    if (fileRef.current) fileRef.current.value = '';
    await onChanged();
  }

  return (
    <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-medium">Вложения</h2>
      <div className="flex gap-2">
        <input ref={fileRef} type="file" className="w-full rounded border px-3 py-2" />
        <button className="rounded bg-slate-900 px-4 py-2 text-white" onClick={() => void upload()}>Загрузить</button>
      </div>
      <ul className="space-y-2">
        {attachments.map((attachment) => (
          <li key={attachment.id} className="flex items-center justify-between rounded border p-2 text-sm">
            <div>
              <a href={attachment.storagePath} className="font-medium text-blue-700 hover:underline" target="_blank">
                {attachment.originalName}
              </a>
              <div className="text-slate-500">{attachment.mimeType} · {formatDate(attachment.uploadedAt)}</div>
            </div>
            <button
              className="text-red-600"
              onClick={async () => {
                await fetch(`/api/tasks/${taskId}/attachments/${attachment.id}`, { method: 'DELETE' });
                await onChanged();
              }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
