import React from 'react';

export default function Card({ children, title, action, className = '', style, onClick }) {
    return (
        <div
            className={['card', onClick && 'card-interactive', className].filter(Boolean).join(' ')}
            onClick={onClick}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
            onKeyDown={onClick ? (event) => {
                if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    onClick(event);
                }
            } : undefined}
            style={style}
        >
            {(title || action) && (
                <div className="card-heading">
                    {title && <h3>{title}</h3>}
                    {action}
                </div>
            )}
            {children}
        </div>
    );
}
