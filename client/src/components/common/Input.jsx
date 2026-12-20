import React, { useId } from 'react';

const Input = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    placeholder,
    min,
    max,
    step,
    required = false,
    error,
    disabled = false
}) => {
    const id = useId();
    return (
        <div className="form-field">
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
                id={id}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                min={min}
                max={max}
                step={step}
                disabled={disabled}
                required={required}
                className="input-field"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? id + "-error" : undefined}
            />
            {error && <span className="form-error" id={id + "-error"}>{error}</span>}
        </div>
    );
};

export default Input;
