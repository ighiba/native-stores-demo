import type { TaskModel } from '../../../models/TaskModel';

export default function toggleTaskById(
  id: string,
  list: TaskModel[]
): TaskModel[] {
  const index = list.findIndex((task) => task.id === id);

  if (index === -1) return list;
  const task = list[index];
  if (!task) return list;

  const updatedTask: TaskModel = { ...task, isCompleted: !task.isCompleted };
  const updatedList = list.slice();
  updatedList[index] = updatedTask;

  return updatedList;
}
