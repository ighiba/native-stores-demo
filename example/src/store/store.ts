import { makeAutoObservable, ObservableMap } from 'mobx';
import type { TaskModel } from './models';
import { createTask } from './helpers';
import { NativeStoresDemo } from '../../../src/NativeNativeStoresDemo';

export class TasksStore {
  tasks = new ObservableMap<string, TaskModel>();

  constructor() {
    makeAutoObservable(this);
  }

  get list(): TaskModel[] {
    return Array.from(this.tasks.values());
  }

  get remainingCount(): number {
    return this.list.filter((task) => !task.isCompleted).length;
  }

  saveTask(task: TaskModel) {
    this.tasks.set(task.id, task);
  }

  createTask(title: string): TaskModel {
    const task = createTask(title);
    this.saveTask(task);
    return task;
  }

  toggleTask(id: string) {
    const task = this.tasks.get(id);
    if (!task) return;
    task.toggle();
  }

  removeTask(id: string) {
    this.tasks.delete(id);
    NativeStoresDemo.removeTask(id);
  }
}

export class StoreSingleton {
  private static _store?: TasksStore;

  public static initStore() {
    if (!StoreSingleton._store) {
      StoreSingleton._store = new TasksStore();
    }

    return StoreSingleton._store;
  }

  static get store(): TasksStore {
    return StoreSingleton._store as TasksStore;
  }
}
