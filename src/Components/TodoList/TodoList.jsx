import React, { useState } from 'react';
import Preferences from './Preferences';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, removeTodo, toggleTOdo } from '../../redux/features/todo/todoSlice';

const TodoList = () => {
    const [text, settext] = useState("")
    const todoData = useSelector(state => state.todos)

    const dispatch = useDispatch()

    console.log(todoData);

    const handlerAddTask = () => {
        if (text.trim()) {
            dispatch(addTodo(text))
            settext("")
        }
    }


    return (
        <div className=' dark:bg-gray-800 dark:text-white  flex flex-col items-center space-y-4 mt-10'>
            <h1 className='text-xl font-bold '>Todo List App</h1>
            <div className='space-x-2'>
                <input type="text"
                    // value={text}
                    onChange={(e) => settext(e.target.value)}
                    placeholder='Add a todo'
                    className='py-2 px-4 border border-gray-300 text-black '
                />
                <button onClick={handlerAddTask} className='btn bg-green-600 text-white'>Add</button>
            </div>
            <div>
                <ul className='w-full max-w-md'>
                    {
                        todoData.length > 0 ? todoData.map((todo, index) => <li key={index} className='flex justify-start items-center px-4 py-2 border-b space-x-4'>
                            <span onClick={() => dispatch((toggleTOdo(todo.id)))} className={`${todo.completed ? "line-through" : ""}`}>{todo.text}</span>
                            <button onClick={() => dispatch(removeTodo(todo.id))} className='text-red-400 hover:underline'>Remove</button>
                        </li>) : <p>Data Not found</p>
                    }

                </ul>
            </div>
            <Preferences></Preferences>
        </div>
    );
};

export default TodoList;