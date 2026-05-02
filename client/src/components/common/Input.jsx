import React from 'react';

const Input = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    error,
    disabled = false
}) => {
    return (
        <div style={{ marginBottom: '1rem' }}>
            {label && (
                <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '500',
                    color: 'var(--text-main)'
                }}>
                    {label} {required && <span style={{ color: 'var(--error-color)' }}>*</span>}
                </label>
            )}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
                className="input-field" // Utilizing global CSS class but we could scope it here too
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: error ? '1px solid var(--error-color)' : '1px solid #ddd',
                    fontSize: '1rem',
                    backgroundColor: disabled ? '#f5f5f5' : 'white',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                }}
            />
            {error && <span style={{ color: 'var(--error-color)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'block' }}>{error}</span>}
        </div>
    );
};

export default Input;
