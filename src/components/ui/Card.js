'use client';

import { ArrowDownRight, ArrowUpRight, MoreVertical } from 'lucide-react';
import estilos from './Card.module.css';

const clasesPorTono = {
    income: estilos.ingresos,
    expense: estilos.gastos,
    savings: estilos.ahorros,
};

function crearRutaGrafico(datos) {
    if (!Array.isArray(datos) || datos.length < 2) return '';

    const ancho = 120;
    const alto = 30;
    const valores = datos.map(Number);
    const minimo = Math.min(...valores);
    const rango = Math.max(...valores) - minimo || 1;

    const puntos = valores.map((valor, indice) => {
        const x = (indice / (valores.length - 1)) * ancho;
        const y = alto - ((valor - minimo) / rango) * (alto - 4) - 2;
        return { x, y };
    });

    let ruta = `M ${puntos[0].x.toFixed(1)} ${puntos[0].y.toFixed(1)}`;

    for (let indice = 1; indice < puntos.length - 1; indice += 1) {
        const actual = puntos[indice];
        const siguiente = puntos[indice + 1];
        const puntoMedioX = (actual.x + siguiente.x) / 2;
        const puntoMedioY = (actual.y + siguiente.y) / 2;
        ruta += ` Q ${actual.x.toFixed(1)} ${actual.y.toFixed(1)} ${puntoMedioX.toFixed(1)} ${puntoMedioY.toFixed(1)}`;
    }

    const ultimoPunto = puntos[puntos.length - 1];
    ruta += ` T ${ultimoPunto.x.toFixed(1)} ${ultimoPunto.y.toFixed(1)}`;
    return ruta;
}

export default function Card({
    title,
    value,
    change,
    tone = 'income',
    trend = 'up',
    chartData = [12, 15, 13, 18, 17, 23, 22, 28, 26, 34, 31, 38],
    onMenuClick,
    menuLabel = 'Mas opciones',
    className = '',
}) {
    const IconoTendencia = trend === 'down' ? ArrowDownRight : ArrowUpRight;
    const rutaGrafico = crearRutaGrafico(chartData);
    const clasesTarjeta = [estilos.tarjeta, clasesPorTono[tone] || clasesPorTono.income, className]
        .filter(Boolean)
        .join(' ');

    return (
        <article className={clasesTarjeta}>
            <header className={estilos.encabezado}>
                <span className={estilos.titulo}>{title}</span>
                <button
                    type="button"
                    className={estilos.botonMenu}
                    aria-label={menuLabel}
                    onClick={onMenuClick}
                >
                    <MoreVertical aria-hidden="true" />
                </button>
            </header>

            <svg
                className={estilos.grafico}
                viewBox="0 0 120 32"
                preserveAspectRatio="none"
                role="img"
                aria-label={`Trend for ${title}`}
            >
                <path className={estilos.lineaGrafico} d={rutaGrafico} />
            </svg>

            <footer className={estilos.pie}>
                <strong className={estilos.valor}>{value}</strong>
                <span className={`${estilos.cambio} ${trend === 'down' ? estilos.baja : estilos.alza}`}>
                    <IconoTendencia aria-hidden="true" />
                    {change}
                </span>
            </footer>
        </article>
    );
}
