import { type TaskModel, createTask } from '../../models/TaskModel';
import React, { useCallback, useLayoutEffect, useState, useMemo } from 'react';
import { Button, View } from 'react-native';
import TaskList from './elements/TaskList/TaskList';
import toggleTaskById from './helpers/taskToggle';
import styles from './Tasks.styles';

type NavigationLike = {
  setOptions: (opts: {
    title?: string;
    headerRight?: () => React.ReactNode;
  }) => void;
};

type Props = {
  navigation?: NavigationLike;
};

export default function Tasks({ navigation }: Props) {
  const [tasks, setTasks] = useState<TaskModel[]>([
    createTask('Task 1'),
    createTask('Task 2'),
    createTask('Task 3'),
  ]);

  const remainingTaskCount = useMemo(
    () => tasks.filter((task) => !task.isCompleted).length,
    [tasks]
  );

  const handleAddTask = useCallback(() => {
    setTasks((prev) => [...prev, createTask(`Task ${prev.length + 1}`)]);
  }, []);

  const handleToggleTask = (task: TaskModel) => {
    setTasks((prev) => toggleTaskById(task.id, prev));
  };

  const headerRight = useCallback(
    () => <Button title="Add Task" onPress={handleAddTask} />,
    [handleAddTask]
  );

  useLayoutEffect(() => {
    navigation?.setOptions({
      title: `Remaining tasks: ${remainingTaskCount}`,
      headerRight,
    });
  }, [navigation, headerRight, remainingTaskCount]);

  return (
    <View style={styles.container}>
      <TaskList tasks={tasks} onDonePress={handleToggleTask} />
    </View>
  );
}
