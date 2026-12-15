'use client';

import { ArrowRight, ChevronDown, MapPin, Plus, Search } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import styles from './page.module.css';

const sizes = ['small', 'medium', 'large'];
const radii = ['full', 'large', 'medium', 'small', 'none'];
const colors = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'];
const variants = ['solid', 'faded', 'bordered', 'light', 'flat', 'ghost', 'shadow'];

const labels = {
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    full: 'Full',
    none: 'None',
    default: 'Default',
    primary: 'Primary',
    secondary: 'Secondary',
    success: 'Success',
    warning: 'Warning',
    danger: 'Danger',
    solid: 'Solid',
    faded: 'Faded',
    bordered: 'Bordered',
    light: 'Light',
    flat: 'Flat',
    ghost: 'Ghost',
    shadow: 'Shadow',
};

const financialCards = [
    {
        title: 'Total Income',
        value: '$85,992',
        change: '17%',
        tone: 'income',
        chartData: [12, 13, 12, 18, 16, 22, 21, 28, 25, 36, 34, 41],
    },
    {
        title: 'Total Expense',
        value: '$38,160',
        change: '44%',
        tone: 'expense',
        chartData: [38, 34, 36, 28, 29, 22, 24, 18, 19, 14, 17, 12],
    },
    {
        title: 'Total Saving',
        value: '$47,832',
        change: '45%',
        tone: 'savings',
        chartData: [14, 16, 15, 21, 20, 24, 23, 31, 29, 35, 34, 42],
    },
];

const badgeStates = [
    { status: 'default', label: 'Default' },
    { status: 'processing', label: 'Processing' },
    { status: 'success', label: 'Success' },
    { status: 'warning', label: 'Warning' },
    { status: 'error', label: 'Error' },
];

const badgeVariants = ['dot', 'filled', 'outlined', 'outlinedDot'];

const avatarSizes = [
    { size: 'small', label: 'Small', pixels: '24px' },
    { size: 'medium', label: 'Medium', pixels: '40px' },
    { size: 'large', label: 'Large', pixels: '54px' },
    { size: 'extraLarge', label: 'Extra large', pixels: '64px' },
];

export default function ComponentShowcase() {
    return (
        <main className={styles.page}>
            <section className={styles.financialSummary}>
                <header className={styles.financialHeader}>
                    <h1 className={styles.financialTitle}>Financial Record</h1>
                    <button className={styles.monthFilter} type="button">
                        Month
                        <ChevronDown aria-hidden="true" />
                    </button>
                </header>
                <div className={styles.financialCards}>
                    {financialCards.map((card) => (
                        <Card key={card.title} {...card} />
                    ))}
                </div>
            </section>

            <h2 className={styles.title}>Button</h2>

            <section className={styles.section}>
                <h2>Sizes</h2>
                <div className={styles.row}>
                    {sizes.map((size) => (
                        <Button key={size} size={size}>
                            {labels[size]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2>Radius</h2>
                <div className={styles.row}>
                    {radii.map((radius) => (
                        <Button key={radius} radius={radius}>
                            {labels[radius]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2>Colors</h2>
                <div className={styles.row}>
                    {colors.map((color) => (
                        <Button key={color} color={color}>
                            {labels[color]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2>Variants</h2>
                <div className={styles.row}>
                    {variants.map((variant) => (
                        <Button key={variant} color="primary" variant={variant}>
                            {labels[variant]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2>Icons and loading</h2>
                <div className={styles.row}>
                    <Button color="primary" startIcon={<Plus />}>
                        Add item
                    </Button>
                    <Button
                        color="success"
                        endIcon={<ArrowRight />}
                        onClick={() => new Promise((resolve) => setTimeout(resolve, 1200))}
                    >
                        Save (demo loader)
                    </Button>
                </div>
            </section>

            <section className={styles.section}>
                <h2>Inputs</h2>
                <div className={styles.inputsDemo}>
                    <Input
                        label="Search schedule"
                        placeholder="Subject, classroom or teacher"
                        startIcon={<Search aria-hidden="true" />}
                        helperText="Find a class in your weekly schedule."
                    />
                    <Input
                        label="Classroom"
                        placeholder="Select a classroom"
                        startIcon={<MapPin aria-hidden="true" />}
                        disabled
                    />
                </div>
            </section>

            <section className={styles.section}>
                <h2>Badge</h2>
                {badgeVariants.map((variant) => (
                    <div className={styles.row} key={variant}>
                        {badgeStates.map(({ status, label }) => (
                            <Badge key={status} status={status} variant={variant}>
                                {label}
                            </Badge>
                        ))}
                    </div>
                ))}
            </section>

            <section className={styles.section}>
                <h2>Avatar Size</h2>
                <div className={styles.avatarRow}>
                    {avatarSizes.map(({ size, label, pixels }) => (
                        <div className={styles.avatarSample} key={size}>
                            <span className={styles.avatarLabel}>{label}</span>
                            <Avatar name="Sam Anderson" size={size} />
                            <span className={styles.avatarSize}>{pixels}</span>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
