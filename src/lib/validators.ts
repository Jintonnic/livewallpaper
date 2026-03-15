import { TASK_PRIORITIES } from './task-priority';
import { TASK_STATUSES } from './task-status';

export function assertNonEmptyTitle(title: unknown): string {
  if (typeof title !== 'string') throw new Error('Title is required');
  const trimmed = title.trim();
  if (!trimmed) throw new Error('Title is required');
  if (trimmed.length > 200) throw new Error('Title is too long (max 200 chars)');
  return trimmed;
}

export function validateStatus(status: unknown) {
  if (status == null) return;
  if (!TASK_STATUSES.some((item) => item.value === status)) {
    throw new Error('Invalid status');
  }
}

export function validatePriority(priority: unknown) {
  if (priority == null || priority === '') return;
  if (!TASK_PRIORITIES.some((item) => item.value === priority)) {
    throw new Error('Invalid priority');
  }
}
