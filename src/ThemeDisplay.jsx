import React from 'react';

function ThemeDisplay({ isDark }) {
    // Змінюємо кольори залежно від стану теми
    const blockStyle = {
        backgroundColor: isDark ? '#222222' : '#ffffff',
        color: isDark ? '#ffffff' : '#333333',
        borderColor: isDark ? '#444444' : '#dddddd',
        transition: 'all 0.3s ease'
    };

    return (
        <div className="theme-section" style={blockStyle}>
            <h4>{isDark ? '🌙 Темна тема' : '☀️ Світла тема'}</h4>
            <p>Колір фону цього блоку змінюється через пропси.</p>
        </div>
    );
}

export default ThemeDisplay;