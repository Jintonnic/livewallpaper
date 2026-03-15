export const TASK_PRIORITIES = [
  { value: 'low', label: 'Низкий' },
  { value: 'medium', label: 'Средний' },
  { value: 'high', label: 'Высокий' }
] as const;

export type TaskPriorityValue = (typeof TASK_PRIORITIES)[number]['value'];
