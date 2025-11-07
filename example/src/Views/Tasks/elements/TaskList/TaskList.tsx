import { type TaskModel } from '../../../../store/models';
import { FlatList } from 'react-native';
import { TaskListItem } from './elements/TaskListItem';
import styles from './TaskList.styles';

type Props = {
  tasks: TaskModel[];
  onDonePress: (task: TaskModel) => void;
};

export function TaskList({ tasks, onDonePress }: Props) {
  const renderItem = ({ item }: { item: TaskModel }) => {
    return <TaskListItem task={item} onDonePress={onDonePress} />;
  };

  return (
    <FlatList style={styles.container} data={tasks} renderItem={renderItem} />
  );
}
