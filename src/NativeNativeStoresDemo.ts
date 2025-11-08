import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type Task = {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: number;
};

export interface Spec extends TurboModule {
  /** Save a new task or update an existing one */
  saveTask(task: Task): void;

  /** Remove a task from the store if it exists */
  removeTask(taskId: string): void;
}

const NativeStoresDemoModule =
  TurboModuleRegistry.getEnforcing<Spec>('NativeStoresDemo');

export const NativeStoresDemo = {
  saveTask: NativeStoresDemoModule.saveTask,
  removeTask: NativeStoresDemoModule.removeTask,
};
