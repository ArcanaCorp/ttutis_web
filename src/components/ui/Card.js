'use client';

import { ArrowDownRight, ArrowUpRight, MoreVertical } from 'lucide-react';
import styles from './Card.module.css';

const toneStyles = {
    income: styles.income,
    expense: styles.expense,
    savings: styles.savings,
};

function createChartPath(data) {
    if (!Array.isArray(data) || data.length < 2) return '';

    const width = 120;
    const height = 30;
    const values = data.map(Number);
    const minimum = Math.min(...values);
    const range = Math.max(...values) - minimum || 1;

    const points = values.map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - ((value - minimum) / range) * (height - 4) - 2;
        return { x, y };
    });

    let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

    for (let index = 1; index < points.length - 1; index += 1) {
        const current = points[index];
        const next = points[index + 1];
        const midpointX = (current.x + next.x) / 2;
        const midpointY = (current.y + next.y) / 2;
        path += ` Q ${current.x.toFixed(1)} ${current.y.toFixed(1)} ${midpointX.toFixed(1)} ${midpointY.toFixed(1)}`;
    }

    const lastPoint = points[points.length - 1];
    path += ` T ${lastPoint.x.toFixed(1)} ${lastPoint.y.toFixed(1)}`;
    return path;
}

export default function Card({
    title,
    value,
    change,
    tone = 'income',
    trend = 'up',
    chartData = [12, 15, 13, 18, 17, 23, 22, 28, 26, 34, 31, 38],
    onMenuClick,
    menuLabel = 'More options',
    className = '',
}) {
    const TrendIcon = trend === 'down' ? ArrowDownRight : ArrowUpRight;
    const chartPath = createChartPath(chartData);
    const cardClassName = [styles.card, toneStyles[tone] || toneStyles.income, className]
        .filter(Boolean)
        .join(' ');

    return (
        <article className={cardClassName}>
            <header className={styles.header}>
                <span className={styles.title}>{title}</span>
                <button
                    type="button"
                    className={styles.menuButton}
                    aria-label={menuLabel}
                    onClick={onMenuClick}
                >
                    <MoreVertical aria-hidden="true" />
                </button>
            </header>

            <svg
                className={styles.chart}
                viewBox="0 0 120 32"
                preserveAspectRatio="none"
                role="img"
                aria-label={`Trend for ${title}`}
            >
                <path className={styles.chartLine} d={chartPath} />
            </svg>

            <footer className={styles.footer}>
                <strong className={styles.value}>{value}</strong>
                <span className={`${styles.change} ${trend === 'down' ? styles.down : styles.up}`}>
                    <TrendIcon aria-hidden="true" />
                    {change}
                </span>
            </footer>
        </article>
    );
}
