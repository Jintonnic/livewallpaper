'use client';

import { useRef, useState } from 'react';

export function TaskQuickAdd({ onCreated }: { onCreated: () => Promise<void> }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function createTask() {
    const trimmed = title.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: trimmed })
    });
    setLoading(false);
    if (response.ok) {
      setTitle('');
      await onCreated();
      inputRef.current?.focus();
      return;
    }

    const payload = await response.json().catch(() => null);
    setError(payload?.error?.message ?? 'Не удалось добавить задачу');
  }

  return (
    <div className="mb-4">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          className="w-full rounded-lg border border-slate-300 px-4 py-3"
          placeholder="Быстро добавьте задачу..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              void createTask();
            }
          }}
        />
        <button
          className="rounded-lg bg-slate-900 px-4 py-3 text-white disabled:opacity-60"
          onClick={() => void createTask()}
          disabled={loading}
        >
          Добавить
        </button>
      </div>
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
