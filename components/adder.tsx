import { useState } from 'react';
import { TextInput, View, Button } from 'react-native';
import styles from '../styles';

export default function Adder ({ onAdd } : {
    onAdd: (input: string) => void,
}) {
    const [input, setInput] = useState('');
    
    function handleAdd() {
        onAdd(input);
        setInput('');
    }

    return (
        <View style={styles.row}>
            <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder = 'Add todo'
            />
            <Button
                title = 'Add'
                onPress = {handleAdd}
            />
        </View>
    )
}