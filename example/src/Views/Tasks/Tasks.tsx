import React, { useCallback, useLayoutEffect, useMemo, useState } from 'react';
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
  const tasksStore = useMemo(() => StoreSingleton.store, []);

  const [taskCreatedCount, setTaskCount] = useState(0);

  const handleAddTask = useCallback(() => {
    tasksStore.createTask(`Task ${taskCreatedCount}`);
    setTaskCount(taskCreatedCount + 1);
  }, [tasksStore, taskCreatedCount]);

  const handleToggleTask = useCallback(
    (taskId: string) => {
      tasksStore.toggleTask(taskId);
    },
    [tasksStore]
  );

  const handleRemoveTask = useCallback(
    (taskId: string) => {
      tasksStore.removeTask(taskId);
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
        onRemovePress={handleRemoveTask}
      />
    </View>
  );
}

export const TasksView = observer(Tasks);
