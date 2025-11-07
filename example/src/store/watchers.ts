// example/src/store/watchers.ts
import { type IMapDidChange, observe, reaction } from 'mobx';
import { RootStore } from './store';

export function startWatchers(root: RootStore) {
  const disposeReaction = reaction(
    () => root.tasksStore.list,
    (list) => {
      console.log('[tasks reaction] task list size:', list.length, list);
    },
    { fireImmediately: true }
  );

  const disposeObserve = observe(
    root.tasksStore.tasks,
    (change: IMapDidChange<string, any>) => {
      switch (change.type) {
        case 'add':
          console.log('[tasks observe]', 'add', change.name, {
            newValue: change.newValue,
          });
          break;
        case 'update':
          console.log('[tasks observe]', 'update', change.name, {
            newValue: change.newValue,
            oldValue: change.oldValue,
          });
          break;
        case 'delete':
          console.log('[tasks observe]', 'delete', change.name, {
            oldValue: change.oldValue,
          });
          break;
      }
    }
  );

  return () => {
    disposeReaction();
    disposeObserve();
  };
}
