import {
    CircleCheck,
    CircleMinus,
    CircleX,
    LoaderCircle,
    TriangleAlert,
} from 'lucide-react';
import styles from './Badge.module.css';

const statuses = {
    default: {
        label: 'Default',
        className: styles.statusDefault,
        Icon: CircleMinus,
    },
    processing: {
        label: 'Processing',
        className: styles.statusProcessing,
        Icon: LoaderCircle,
    },
    success: {
        label: 'Success',
        className: styles.statusSuccess,
        Icon: CircleCheck,
    },
    warning: {
        label: 'Warning',
        className: styles.statusWarning,
        Icon: TriangleAlert,
    },
    error: {
        label: 'Error',
        className: styles.statusError,
        Icon: CircleX,
    },
};

const variants = {
    dot: styles.dot,
    filled: styles.filled,
    outlined: styles.outlined,
    outlinedDot: styles.outlinedDot,
};

export default function Badge({
    children,
    status = 'default',
    variant = 'dot',
    icon,
    className = '',
    ...props
}) {
    const statusConfig = statuses[status] || statuses.default;
    const variantClassName = variants[variant] || variants.dot;
    const StatusIcon = statusConfig.Icon;
    const showIcon = variant === 'filled' || variant === 'outlined';
    const showDot = variant === 'dot' || variant === 'outlinedDot';

    const badgeClassName = [
        styles.badge,
        statusConfig.className,
        variantClassName,
        status === 'processing' && showIcon && styles.spinning,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={badgeClassName} {...props}>
            {showDot && <span className={styles.statusDot} aria-hidden="true" />}
            {showIcon && (
                <span className={styles.icon} aria-hidden="true">
                    {icon || <StatusIcon />}
                </span>
            )}
            <span>{children ?? statusConfig.label}</span>
        </span>
    );
}
