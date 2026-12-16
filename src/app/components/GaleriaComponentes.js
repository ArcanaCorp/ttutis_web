// Galería de componentes de la librería de UI. Se centra en mostrar ejemplos de uso y estilos.
'use client';

import { ArrowRight, Plus, Search } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import estilos from './GaleriaComponentes.module.css';

const tamanosBoton = ['small', 'medium', 'large'];
const radiosBoton = ['full', 'large', 'medium', 'small', 'none'];
const coloresBoton = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'];
const variantesBoton = ['solid', 'faded', 'bordered', 'light', 'flat', 'ghost', 'shadow'];

const etiquetasBoton = {
    small: 'Pequeño',
    medium: 'Mediano',
    large: 'Grande',
    full: 'Completo',
    none: 'Sin radio',
    default: 'Predeterminado',
    primary: 'Primario',
    secondary: 'Secundario',
    success: 'Éxito',
    warning: 'Advertencia',
    danger: 'Peligro',
    solid: 'Sólido',
    faded: 'Suave',
    bordered: 'Con borde',
    light: 'Ligero',
    flat: 'Plano',
    ghost: 'Fantasma',
    shadow: 'Con sombra',
};

const tarjetasFinancieras = [
    {
        title: 'Ingresos totales',
        value: '$85,992',
        change: '17%',
        tone: 'income',
        chartData: [12, 13, 12, 18, 16, 22, 21, 28, 25, 36, 34, 41],
    },
    {
        title: 'Gastos totales',
        value: '$38,160',
        change: '44%',
        tone: 'expense',
        chartData: [38, 34, 36, 28, 29, 22, 24, 18, 19, 14, 17, 12],
    },
    {
        title: 'Ahorro total',
        value: '$47,832',
        change: '45%',
        tone: 'savings',
        chartData: [14, 16, 15, 21, 20, 24, 23, 31, 29, 35, 34, 42],
    },
];

const estadosInsignia = [
    { status: 'default', label: 'Predeterminado' },
    { status: 'processing', label: 'Procesando' },
    { status: 'success', label: 'Correcto' },
    { status: 'warning', label: 'Advertencia' },
    { status: 'error', label: 'Error' },
];

const variantesInsignia = ['dot', 'filled'];

const tamanosAvatar = [
    { size: 'small', label: 'Pequeño', pixeles: '24px' },
    { size: 'medium', label: 'Mediano', pixeles: '40px' },
    { size: 'large', label: 'Grande', pixeles: '54px' },
    { size: 'extraLarge', label: 'Extra grande', pixeles: '64px' },
];

function simularCarga() {
    return new Promise((resolver) => setTimeout(resolver, 1200));
}

export default function GaleriaComponentes() {
    return (
        <div className={estilos.pagina}>
            <section className={estilos.resumenFinanciero}>
                <header className={estilos.encabezadoFinanciero}>
                    <h2 className={estilos.tituloFinanciero}>Tarjetas financieras</h2>
                </header>
                <div className={estilos.tarjetasFinancieras}>
                    {tarjetasFinancieras.map((tarjeta) => (
                        <Card key={tarjeta.title} {...tarjeta} />
                    ))}
                </div>
            </section>

            <h2 className={estilos.tituloSeccion}>Botones</h2>

            <section className={estilos.seccion}>
                <h2>Tamaños</h2>
                <div className={estilos.fila}>
                    {tamanosBoton.map((tamano) => (
                        <Button key={tamano} size={tamano}>
                            {etiquetasBoton[tamano]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={estilos.seccion}>
                <h2>Redondeado</h2>
                <div className={estilos.fila}>
                    {radiosBoton.map((radio) => (
                        <Button key={radio} radius={radio}>
                            {etiquetasBoton[radio]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={estilos.seccion}>
                <h2>Colores</h2>
                <div className={estilos.fila}>
                    {coloresBoton.map((color) => (
                        <Button key={color} color={color}>
                            {etiquetasBoton[color]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={estilos.seccion}>
                <h2>Variantes</h2>
                <div className={estilos.fila}>
                    {variantesBoton.map((variante) => (
                        <Button key={variante} color="primary" variant={variante}>
                            {etiquetasBoton[variante]}
                        </Button>
                    ))}
                </div>
            </section>

            <section className={estilos.seccion}>
                <h2>Iconos y carga</h2>
                <div className={estilos.fila}>
                    <Button color="primary" startIcon={<Plus />}>
                        Agregar
                    </Button>
                    <Button
                        color="success"
                        endIcon={<ArrowRight />}
                        onClick={simularCarga}
                    >
                        Simular acción
                    </Button>
                </div>
            </section>

            <section className={estilos.seccion}>
                <h2>Inputs</h2>
                <div className={estilos.muestraEntradas}>
                    <Input
                        label="Ingresa contraseña"
                        placeholder="••••••••"
                        startIcon={<Search />}
                        helperText="Texto de importancia"
                    />
                </div>
            </section>

            <section className={estilos.seccion}>
                <h2>Insignias</h2>
                {variantesInsignia.map((variante) => (
                    <div className={estilos.fila} key={variante}>
                        {estadosInsignia.map(({ status, label }) => (
                            <Badge key={status} status={status} variant={variante}>
                                {label}
                            </Badge>
                        ))}
                    </div>
                ))}
            </section>

            <section className={estilos.seccion}>
                <h2>Tamaños de avatar</h2>
                <div className={estilos.filaAvatares}>
                    {tamanosAvatar.map(({ size, label, pixeles }) => (
                        <div className={estilos.muestraAvatar} key={size}>
                            <span className={estilos.etiquetaAvatar}>{label}</span>
                            <Avatar name="Ana Martínez" size={size} />
                            <span className={estilos.tamanoAvatar}>{pixeles}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
