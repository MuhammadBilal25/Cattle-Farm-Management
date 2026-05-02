import React from 'react';

const Card = ({ children, title, action, className = '', style = {}, onClick }) => {
    return (
        <div
            className={`card ${className}`}
            onClick={onClick}
            style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                padding: '1.5rem',
                border: '1px solid #f0f0f0',
                transition: onClick ? 'transform 0.2s, box-shadow 0.2s' : 'none',
                cursor: onClick ? 'pointer' : 'default',
                ...style
            }}
            onMouseOver={(e) => onClick && (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseOut={(e) => onClick && (e.currentTarget.style.transform = 'translateY(0)')}
        >
            {(title || action) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f5f5f5', paddingBottom: '1rem' }}>
                    {title && <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>{title}</h3>}
                    {action && <div>{action}</div>}
                </div>
            )}
            {children}
        </div>
    );
};

export default Card;
