import React from 'react';

const Button = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary', // primary, secondary, danger, outline
    disabled = false,
    isLoading = false,
    className = '',
    style = {}
}) => {
    const baseStyle = {
        padding: '0.6rem 1.2rem',
        borderRadius: '6px',
        border: 'none',
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
        fontWeight: '600',
        fontSize: '0.95rem',
        transition: 'all 0.2s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        opacity: disabled || isLoading ? 0.7 : 1,
        ...style
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--primary-color)',
            color: 'white',
        },
        secondary: {
            backgroundColor: 'var(--secondary-color)',
            color: 'white',
        },
        danger: {
            backgroundColor: 'var(--error-color)',
            color: 'white',
        },
        outline: {
            backgroundColor: 'transparent',
            border: '1px solid var(--primary-color)',
            color: 'var(--primary-color)',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: 'var(--text-secondary)',
        }
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || isLoading}
            className={`${className}`}
            style={{ ...baseStyle, ...variants[variant], ...style }}
        >
            {isLoading && <span className="spinner">⌛</span>}
            {children}
        </button>
    );
};

export default Button;
