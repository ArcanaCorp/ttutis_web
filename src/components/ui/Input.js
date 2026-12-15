'use client';

import { useId } from 'react';
import styles from './Input.module.css';

const sizes = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
};

export default function Input({
    label,
    helperText,
    error,
    startIcon,
    endIcon,
    size = 'medium',
    fullWidth = true,
    id,
    type = 'text',
    disabled = false,
    required = false,
    className = '',
    wrapperClassName = '',
    ...props
}) {
    const generatedId = useId();
    const inputId = id || `input-${generatedId}`;
    const helperId = helperText ? `${inputId}-helper` : null;
    const errorId = error ? `${inputId}-error` : null;
    const { 'aria-describedby': externalDescribedBy, ...inputProps } = props;
    const describedBy = [externalDescribedBy, helperId, errorId]
        .filter(Boolean)
        .join(' ');

    const wrapperClasses = [
        styles.wrapper,
        fullWidth && styles.fullWidth,
        wrapperClassName,
    ]
        .filter(Boolean)
        .join(' ');

    const fieldClasses = [
        styles.field,
        sizes[size] || sizes.medium,
        error && styles.hasError,
        disabled && styles.disabled,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={wrapperClasses}>
            {label && (
                <label className={styles.label} htmlFor={inputId}>
                    {label}
                    {required && <span className={styles.required} aria-hidden="true">*</span>}
                </label>
            )}

            <div className={fieldClasses}>
                {startIcon && <span className={styles.icon}>{startIcon}</span>}
                <input
                    id={inputId}
                    type={type}
                    className={[styles.input, className].filter(Boolean).join(' ')}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy || undefined}
                    {...inputProps}
                />
                {endIcon && <span className={styles.icon}>{endIcon}</span>}
            </div>

            {helperText && !error && (
                <span className={styles.helperText} id={helperId}>
                    {helperText}
                </span>
            )}
            {error && (
                <span className={styles.error} id={errorId} role="alert">
                    {error}
                </span>
            )}
        </div>
    );
}
