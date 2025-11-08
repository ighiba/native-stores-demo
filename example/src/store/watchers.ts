// example/src/store/watchers.ts
import { type IMapDidChange, observe, reaction } from 'mobx';
import { TasksStore } from './store';

export function startWatchers(tasksStore: TasksStore) {
  const disposeReaction = reaction(
    () => tasksStore.list,
    (list) => {
      console.log(`[RN] Reaction task list size: ${list.length}`);
    },
    { fireImmediately: true }
  );

  const disposeObserve = observe(
    tasksStore.tasks,
    (change: IMapDidChange<string, any>) => {
      switch (change.type) {
        case 'add':
          console.log(
            `[RN] Observe add ID: ${change.name}, title: ${change.newValue.title}`
          );
          break;
        case 'update':
          console.log(
            `[RN] Observe update ID: ${change.name}, title: ${change.newValue.title}`
          );
          break;
        case 'delete':
          console.log(
            `[RN] Observe delete ID: ${change.name}, title: ${change.oldValue.title}`
          );
          break;
      }
    }
  );

  return () => {
    disposeReaction();
    disposeObserve();
  };
}
