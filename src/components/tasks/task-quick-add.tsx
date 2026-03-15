'use client';

import { useRef, useState } from 'react';

export function TaskQuickAdd({ onCreated }: { onCreated: () => Promise<void> }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function createTask() {
    const trimmed = title.trim();
    if (!trimmed) return;
    setLoading(true);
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
    }
  }

  return (
    <div className="mb-4 flex gap-2">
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
  );
}
