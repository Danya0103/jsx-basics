import React from 'react';

// Компонент приймає пропси 'text' та 'color'
function DynamicTitle({ text, color }) {
    return (
        <div className="title-box">
            {/* inline-style для динамічної зміни кольору */}
            <h1 style={{ color: color }}>{text}</h1>
        </div>
    );
}

export default DynamicTitle;