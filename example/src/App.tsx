import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TasksView } from './Views/Tasks/Tasks';
import { StoreSingleton } from './store/store';
import { startWatchers } from './store/watchers';
import { useEffect } from 'react';

StoreSingleton.initStore();

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    const disposer = startWatchers(StoreSingleton.store);
    return () => disposer();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Tasks"
          component={TasksView}
          options={{ title: 'Tasks' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
