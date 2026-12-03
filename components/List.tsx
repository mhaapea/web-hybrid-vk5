import { FlatList, Text, View } from 'react-native';
import { todoType } from './Todo';
import Todo from './Todo';
import styles from '../styles';


export default function List({ todos, onPress, onDelete } : {
    todos: todoType[],
    onPress: (id: string) => void,
    onDelete: (id: string) => void,
}) {
    return (
        <FlatList
            data={todos}
            renderItem={({ item }) => (
                <Todo
                    todo={item}
                    onPress={() => onPress(item.id)}
                    onDelete={() => onDelete(item.id)}
                />
            )}
        />
    )
}