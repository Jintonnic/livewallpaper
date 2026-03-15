export const TASK_STATUSES = [
  { value: 'inbox', label: 'Входящие' },
  { value: 'in_progress', label: 'В работе' },
  { value: 'waiting', label: 'Ждет' },
  { value: 'done', label: 'Готово' }
] as const;

export type TaskStatusValue = (typeof TASK_STATUSES)[number]['value'];
