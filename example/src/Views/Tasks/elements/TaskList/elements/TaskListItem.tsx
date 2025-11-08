import { type TaskModel } from '../../../../../store/models';
import { Button, Text, View } from 'react-native';
import styles from './TaskListItem.styles';
import { useCallback } from 'react';

interface IProps {
  task: TaskModel;
  onDonePress: (taskId: string) => void;
  onRemovePress: (taskId: string) => void;
}

export function TaskListItem({ task, onDonePress, onRemovePress }: IProps) {
  const textStyle = task.isCompleted
    ? styles.textCompleted
    : styles.textDefault;
  const buttonText = task.isCompleted ? 'Undo' : 'Done';

  const handleDoneTask = useCallback(() => {
    onDonePress(task.id);
  }, [onDonePress, task.id]);

  const handleRemoveTask = useCallback(() => {
    onRemovePress(task.id);
  }, [onRemovePress, task.id]);

  return (
    <View style={styles.container} key={task.id}>
      <Button title={buttonText} onPress={handleDoneTask} />
      <Text style={textStyle}>{task.title}</Text>
      <Button color={'red'} title={'X'} onPress={handleRemoveTask} />
    </View>
  );
}
