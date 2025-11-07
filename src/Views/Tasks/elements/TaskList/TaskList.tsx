import { type TaskModel } from '../../../../models/TaskModel';
import { FlatList } from 'react-native';
import styles from './TaskList.styles';
import TaskListItem from './elements/TaskListItem';

type Props = {
  tasks: TaskModel[];
  onDonePress: (task: TaskModel) => void;
};

export default function TaskList({ tasks, onDonePress }: Props) {
  const renderItem = ({ item }: { item: TaskModel }) => {
    return <TaskListItem task={item} onDonePress={onDonePress} />;
  };

  return (
    <FlatList style={styles.container} data={tasks} renderItem={renderItem} />
  );
}
