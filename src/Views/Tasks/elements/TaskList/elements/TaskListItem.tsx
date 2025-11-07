import { type TaskModel } from '../../../../../models/TaskModel';
import { Button, Text, View } from 'react-native';
import styles from './TaskListItem.styles';

type Props = {
  task: TaskModel;
  onDonePress: (task: TaskModel) => void;
};

export default function TaskListItem({ task, onDonePress }: Props) {
  const textStyle = task.isCompleted
    ? styles.textCompleted
    : styles.textDefault;
  const buttonText = task.isCompleted ? 'Undo' : 'Done';

  return (
    <View style={styles.container} key={task.id}>
      <Text style={textStyle}>{task.title}</Text>
      <Button title={buttonText} onPress={() => onDonePress(task)} />
    </View>
  );
}
