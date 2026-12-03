import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import styles from './styles';
import List from './components/List';
import Adder from './components/adder';
import useTodos from './hooks/useTodos';

export default function App() {
  const { todos, addTodo, crossTodo, deleteTodo } = useTodos();

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text> Todo list </Text>
      <Adder onAdd = {addTodo} />
        <List
          todos = { todos }
          onPress = { crossTodo }
          onDelete = { deleteTodo }
        />
    </View>
  );
}