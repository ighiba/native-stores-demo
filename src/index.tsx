import { NativeStoresDemo, type Task } from './NativeNativeStoresDemo';

export function saveTask(task: Task): void {
  NativeStoresDemo.saveTask(task);
}

export function removeTask(id: string): void {
  NativeStoresDemo.removeTask(id);
}
