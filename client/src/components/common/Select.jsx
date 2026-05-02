import React from 'react';

const Select = ({
    label,
    name,
    value,
    onChange,
    options = [],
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
            <select
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: error ? '1px solid var(--error-color)' : '1px solid #ddd',
                    fontSize: '1rem',
                    backgroundColor: disabled ? '#f5f5f5' : 'white',
                    outline: 'none',
                    cursor: 'pointer'
                }}
            >
                {options.map((opt, idx) => (
                    <option key={idx} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <span style={{ color: 'var(--error-color)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'block' }}>{error}</span>}
        </div>
    );
};

export default Select;
