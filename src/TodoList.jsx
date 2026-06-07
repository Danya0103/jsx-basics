import React, { useState } from 'react';

function TodoList({ initialTasks }) {
    // Стан для зберігання списку завдань
    const [tasks, setTasks] = useState(initialTasks);

    // Функція для зміни статусу виконання
    const toggleTask = (id) => {
        setTasks(
            tasks.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    return (
        <div>
            <h3>Мій список завдань:</h3>
            <ul className="task-list">
                {tasks.map(task => (
                    <li
                        key={task.id}
                        // Якщо task.completed true — додаємо клас 'completed'
                        className={`task-item ${task.completed ? 'completed' : ''}`}
                        onClick={() => toggleTask(task.id)}
                    >
                        <input
                            type="checkbox"
                            className="checkbox"
                            checked={task.completed}
                            readOnly
                        />
                        <span>{task.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;