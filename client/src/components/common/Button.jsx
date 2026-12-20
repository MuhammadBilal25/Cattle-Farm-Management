import React from 'react';

export default function Button({ children, onClick, type = 'button', title, variant = 'primary', disabled = false, isLoading = false, className = '', style }) {
    return (
        <button
            type={type}
            title={title}
            aria-label={title}
            onClick={onClick}
            disabled={disabled || isLoading}
            aria-busy={isLoading || undefined}
            className={`ui-button ui-button-${variant} ${className}`}
            style={style}
        >
            {isLoading && <span className="ui-spinner" aria-hidden="true" />}
            {children}
        </button>
    );
}
