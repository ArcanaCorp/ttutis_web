'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Avatar.module.css';

const sizes = {
    small: { className: styles.small, pixels: 24 },
    medium: { className: styles.medium, pixels: 40 },
    large: { className: styles.large, pixels: 54 },
    extraLarge: { className: styles.extraLarge, pixels: 64 },
};

function getInitials(name) {
    const words = name.trim().split(/\s+/).filter(Boolean);

    if (words.length === 0) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

    return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export default function Avatar({
    name = '',
    src,
    initials,
    size = 'medium',
    alt,
    decorative = false,
    className = '',
    ...props
}) {
    const [failedSrc, setFailedSrc] = useState(null);
    const sizeConfig = sizes[size] || sizes.medium;
    const showImage = Boolean(src) && failedSrc !== src;
    const displayInitials = (initials || getInitials(name)).slice(0, 2).toUpperCase();
    const accessibleName = alt || (name ? `Avatar of ${name}` : 'User avatar');
    const avatarClassName = [styles.avatar, sizeConfig.className, className]
        .filter(Boolean)
        .join(' ');

    return (
        <span
            className={avatarClassName}
            role={decorative ? undefined : 'img'}
            aria-label={decorative ? undefined : accessibleName}
            aria-hidden={decorative || undefined}
            {...props}
        >
            {showImage ? (
                <Image
                    className={styles.image}
                    src={src}
                    alt=""
                    width={sizeConfig.pixels}
                    height={sizeConfig.pixels}
                    unoptimized
                    onError={() => setFailedSrc(src)}
                />
            ) : (
                <span className={styles.initials} aria-hidden="true">
                    {displayInitials}
                </span>
            )}
        </span>
    );
}
