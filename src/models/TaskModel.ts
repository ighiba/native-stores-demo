export interface TaskModel {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: number;
}

export function createTask(title: string, now: number = Date.now()): TaskModel {
  return {
    id: generateTaskId(now),
    title,
    isCompleted: false,
    createdAt: now,
  };
}

function generateTaskId(now: number): string {
  const rand = Math.random().toString(36).substring(2, 10);
  const date = now.toString(36);
  return `task-${date}-${rand}`;
}
