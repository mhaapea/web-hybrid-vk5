import { Pressable, Text, View, Button } from 'react-native';
import styles from '../styles';

export type todoType = {
    id: string,
    text: string,
    done: boolean,
}

export default function Todo ({ todo, onPress, onDelete } : {
    todo: todoType,
    onPress: (id: string) => void,
    onDelete: (id: string) => void,
}) {
    return (
        <View style={styles.row}>
            <Pressable 
            style={{width: '90%', margin: 5}}
            onPress={() => onPress(todo.id)}>
                <Text style={todo.done ? styles.crossed : styles.text}>
                    {todo.text}
                </Text>
            </Pressable>
            <Button
                title = 'X'
                onPress = {() => onDelete(todo.id)}/>
        </View>
    )
 }