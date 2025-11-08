import { autorun, makeAutoObservable } from 'mobx';
import { NativeStoresDemo } from '../../../src/NativeNativeStoresDemo';

export class TaskModel {
  /** ID of the task */
  id: string;

  /** Title of the task */
  title: string;

  /** Whether the task is completed */
  isCompleted: boolean;

  /** Timestamp of the task creation */
  createdAt: number;

  constructor(initData: {
    id: string;
    title: string;
    isCompleted: boolean;
    createdAt: number;
  }) {
    this.id = initData.id;
    this.title = initData.title;
    this.isCompleted = initData.isCompleted;
    this.createdAt = initData.createdAt;
    makeAutoObservable(this);

    autorun(() => {
      this.syncData();
    });
  }

  toggle() {
    this.isCompleted = !this.isCompleted;
  }

  private syncData() {
    console.log(`[RN] Sync data ID: ${this.id}, title: ${this.title}`);
    NativeStoresDemo.saveTask({
      id: this.id,
      title: this.title,
      isCompleted: this.isCompleted,
      createdAt: this.createdAt,
    });
  }
}
