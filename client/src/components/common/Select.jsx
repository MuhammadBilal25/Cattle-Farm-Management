import React, { useId } from 'react';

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
            <select
                id={id}
                className="input-field"
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? id + "-error" : undefined}
            >
                {options.map((opt, idx) => (
                    <option key={idx} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <span className="form-error" id={id + "-error"}>{error}</span>}
        </div>
    );
};

export default Select;
