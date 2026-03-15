export type TaskStatus = 'inbox' | 'in_progress' | 'waiting' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | null;

export interface Attachment {
  id: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  storagePath: string;
  uploadedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  descriptionFormat: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  assignee: string | null;
  project: string | null;
  source: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
  attachments?: Attachment[];
}
