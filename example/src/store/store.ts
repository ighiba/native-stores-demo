import { makeAutoObservable, ObservableMap } from 'mobx';
import type { TaskModel } from './models';
import { createTask } from './helpers';

export class RootStore {
  tasksStore = new TasksStore();

  constructor() {
    makeAutoObservable(this);
  }
}

export class TasksStore {
  tasks = new ObservableMap<string, TaskModel>();

  constructor() {
    makeAutoObservable(this);
  }

  get list(): TaskModel[] {
    return Array.from(this.tasks.values());
  }

  get remainingCount(): number {
    return this.list.filter((t) => !t.isCompleted).length;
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
}

export class StoreSingleton {
  private static _store?: RootStore;

  public static initStore() {
    if (!StoreSingleton._store) {
      StoreSingleton._store = new RootStore();
    }

    return StoreSingleton._store;
  }

  static get store(): RootStore {
    return StoreSingleton._store as RootStore;
  }
}
