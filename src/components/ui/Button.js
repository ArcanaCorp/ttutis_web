'use client';

import { useState } from 'react';
import styles from './Button.module.css';

const sizes = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
};

const radii = {
    full: styles.radiusFull,
    large: styles.radiusLarge,
    medium: styles.radiusMedium,
    small: styles.radiusSmall,
    none: styles.radiusNone,
};

const colors = {
    default: styles.colorDefault,
    primary: styles.colorPrimary,
    secondary: styles.colorSecondary,
    success: styles.colorSuccess,
    warning: styles.colorWarning,
    danger: styles.colorDanger,
};

const variants = {
    solid: styles.solid,
    faded: styles.faded,
    bordered: styles.bordered,
    light: styles.light,
    flat: styles.flat,
    ghost: styles.ghost,
    shadow: styles.shadow,
};

export default function Button({
    children,
    size = 'medium',
    radius = 'medium',
    color = 'default',
    variant = 'solid',
    loading = false,
    disabled = false,
    startIcon,
    endIcon,
    icon,
    iconPosition = 'start',
    fullWidth = false,
    type = 'button',
    className = '',
    onClick,
    ...props
}) {
    const [isPending, setIsPending] = useState(false);
    const isLoading = loading || isPending;
    const isDisabled = disabled || isLoading;

    const buttonClassName = [
        styles.button,
        sizes[size] || sizes.medium,
        radii[radius] || radii.medium,
        colors[color] || colors.default,
        variants[variant] || variants.solid,
        fullWidth && styles.fullWidth,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const handleClick = (event) => {
        if (!onClick || isDisabled) return;

        const result = onClick(event);
        if (result && typeof result.then === 'function') {
            setIsPending(true);
            Promise.resolve(result).then(
                () => setIsPending(false),
                () => setIsPending(false)
            );
        }
    };

    const leftIcon = startIcon || (iconPosition === 'start' ? icon : null);
    const rightIcon = endIcon || (iconPosition === 'end' ? icon : null);

    return (
        <button
            type={type}
            className={buttonClassName}
            disabled={isDisabled}
            aria-busy={isLoading || undefined}
            onClick={handleClick}
            {...props}
        >
            {isLoading ? (
                <span className={styles.loader} aria-hidden="true" />
            ) : (
                leftIcon && <span className={styles.icon}>{leftIcon}</span>
            )}
            {children != null && <span className={styles.label}>{children}</span>}
            {!isLoading && rightIcon && <span className={styles.icon}>{rightIcon}</span>}
        </button>
    );
}
