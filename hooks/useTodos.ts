import { useReducer } from 'react';
import type { todoType } from '../components/Todo';

type actionType = 
    | { type: 'add', text: string } 
    | { type: 'cross', id: string }
    | { type: 'delete', id: string };

function reducer (todos: todoType[], action: actionType): todoType[] {
    switch (action.type) {
        case 'add':
            return [...todos, {
                id: Date.now().toString(),
                text: action.text,
                done: false
            }];
        case 'cross':
            return todos.map(
                    todo => todo.id === action.id ? { ...todo, done: !todo.done } : todo
                );
        case 'delete':
            return todos.filter(todo => todo.id !== action.id);
        default:
            throw new Error('Unknown action type');
    }
}

export default function useTodos() {
    const [todos, dispatch] = useReducer(reducer, []);

    function addTodo(text: string) {
        dispatch({ type: 'add', text });
    }

    function crossTodo(id: string) {
        dispatch({ type: 'cross', id });
    }

    function deleteTodo(id: string) {
        dispatch({ type: 'delete', id });
    }

    return { todos, addTodo, crossTodo, deleteTodo };
}