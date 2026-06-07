import React, { useState } from 'react';
import './App.css';
import DynamicTitle from './DynamicTitle';
import TodoList from './TodoList';
import ThemeDisplay from './ThemeDisplay';

function App() {
  // Масив завдань для другого завдання
  const baseTasks = [
    { id: 1, text: 'Вивчити базовий синтаксис JSX', completed: true },
    { id: 2, text: 'Розібратися з пропсами в React', completed: false },
    { id: 3, text: 'Успішно здати лабораторну роботу', completed: false },
  ];

  // Стан для третього завдання (тема)
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
      <div className="container">
        {/* 1️⃣ Завдання 1 */}
        <DynamicTitle text="Основи JSX та Компоненти" color="#2c3e50" />
        <hr />

        {/* 2️⃣ Завдання 2 */}
        <TodoList initialTasks={baseTasks} />
        <hr />

        {/* 3️⃣ Завдання 3 */}
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <h3>Перемикач теми</h3>
          <ThemeDisplay isDark={isDarkMode} />
          <button className="theme-btn" onClick={() => setIsDarkMode(!isDarkMode)}>
            Змінити тему
          </button>
        </div>
      </div>
  );
}

export default App;