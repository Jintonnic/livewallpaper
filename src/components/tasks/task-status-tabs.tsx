import { TASK_STATUSES } from '@/lib/task-status';
import type { TaskStatus } from '@/types/task';

export function TaskStatusTabs({
  active,
  onChange
}: {
  active: TaskStatus | 'all';
  onChange: (status: TaskStatus | 'all') => void;
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <button
        className={`rounded-full px-3 py-1 text-sm ${active === 'all' ? 'bg-slate-900 text-white' : 'bg-white'}`}
        onClick={() => onChange('all')}
      >
        Все
      </button>
      {TASK_STATUSES.map((status) => (
        <button
          key={status.value}
          className={`rounded-full px-3 py-1 text-sm ${active === status.value ? 'bg-slate-900 text-white' : 'bg-white'}`}
          onClick={() => onChange(status.value)}
        >
          {status.label}
        </button>
      ))}
    </div>
  );
}
