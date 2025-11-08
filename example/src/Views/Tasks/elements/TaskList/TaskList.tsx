import { useCallback } from 'react';
import { type TaskModel } from '../../../../store/models';
import { FlatList } from 'react-native';
import { TaskListItem } from './elements/TaskListItem';
import styles from './TaskList.styles';

interface IProps {
  tasks: TaskModel[];
  onDonePress: (taskId: string) => void;
  onRemovePress: (taskId: string) => void;
}

export function TaskList({ tasks, onDonePress, onRemovePress }: IProps) {
  const handleDoneTask = useCallback(
    (taskId: string) => {
      onDonePress(taskId);
    },
    [onDonePress]
  );

  const handleRemoveTask = useCallback(
    (taskId: string) => {
      onRemovePress(taskId);
    },
    [onRemovePress]
  );

  const renderItem = ({ item }: { item: TaskModel }) => {
    return (
      <TaskListItem
        task={item}
        onDonePress={handleDoneTask}
        onRemovePress={handleRemoveTask}
      />
    );
  };

  return (
    <FlatList style={styles.container} data={tasks} renderItem={renderItem} />
  );
}
