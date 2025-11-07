import { autorun, makeAutoObservable } from 'mobx';

export class TaskModel {
  /** ID of the task **/
  id: string;

  /** Title of the task **/
  title: string;

  /** Whether the task is completed **/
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
    // NativeDealsModule.saveCategory({
    //   id: this.id,
    //   name: this.name,
    // })
  }
}
