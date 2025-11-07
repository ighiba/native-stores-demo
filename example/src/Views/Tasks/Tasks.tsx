import { type TaskModel } from '../../store/models';
import React, { useCallback, useLayoutEffect, useMemo } from 'react';
import { Button, View } from 'react-native';
import { TaskList } from './elements/TaskList/TaskList';
import styles from './Tasks.styles';
import { StoreSingleton } from '../../store/store';
import { observer } from 'mobx-react-lite';

interface INavigation {
  setOptions: (options: {
    title?: string;
    headerRight?: () => React.ReactNode;
  }) => void;
}

interface IProps {
  navigation?: INavigation;
}

function Tasks({ navigation }: IProps) {
  const tasksStore = useMemo(() => StoreSingleton.store.tasksStore, []);

  const handleAddTask = useCallback(() => {
    tasksStore.createTask(`Task ${tasksStore.list.length + 1}`);
  }, [tasksStore]);

  const handleToggleTask = useCallback(
    (task: TaskModel) => {
      tasksStore.toggleTask(task.id);
    },
    [tasksStore]
  );

  const headerRight = useCallback(
    () => <Button title="Add Task" onPress={handleAddTask} />,
    [handleAddTask]
  );

  useLayoutEffect(() => {
    navigation?.setOptions({
      title: `Remaining tasks: ${tasksStore.remainingCount}`,
      headerRight,
    });
  }, [navigation, headerRight, tasksStore.remainingCount]);

  return (
    <View style={styles.container}>
      <TaskList
        tasks={Array.from(tasksStore.tasks.values())}
        onDonePress={handleToggleTask}
      />
    </View>
  );
}

export const TasksView = observer(Tasks);
