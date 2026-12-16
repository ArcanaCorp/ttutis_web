'use client';

import { useState } from 'react';
import estilos from './Button.module.css';

const clasesPorTamano = {
    small: estilos.pequeno,
    medium: estilos.mediano,
    large: estilos.grande,
};

const clasesPorRadio = {
    full: estilos.radioCompleto,
    large: estilos.radioGrande,
    medium: estilos.radioMediano,
    small: estilos.radioPequeno,
    none: estilos.sinRadio,
};

const clasesPorColor = {
    default: estilos.colorPredeterminado,
    primary: estilos.colorPrimario,
    secondary: estilos.colorSecundario,
    success: estilos.colorExito,
    warning: estilos.colorAdvertencia,
    danger: estilos.colorPeligro,
};

const clasesPorVariante = {
    solid: estilos.solido,
    faded: estilos.difuminado,
    bordered: estilos.conBorde,
    light: estilos.ligero,
    flat: estilos.plano,
    ghost: estilos.fantasma,
    shadow: estilos.conSombra,
    icon: estilos.soloIcono,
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
    const [estaPendiente, establecerPendiente] = useState(false);
    const estaCargando = loading || estaPendiente;
    const estaDeshabilitado = disabled || estaCargando;

    const clasesBoton = [
        estilos.boton,
        clasesPorTamano[size] || clasesPorTamano.medium,
        clasesPorRadio[radius] || clasesPorRadio.medium,
        clasesPorColor[color] || clasesPorColor.default,
        clasesPorVariante[variant] || clasesPorVariante.solid,
        fullWidth && estilos.anchoCompleto,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const manejarClic = (event) => {
        if (!onClick || estaDeshabilitado) return;

        const resultado = onClick(event);
        if (resultado && typeof resultado.then === 'function') {
            establecerPendiente(true);
            Promise.resolve(resultado).then(
                () => establecerPendiente(false),
                () => establecerPendiente(false)
            );
        }
    };

    const esSoloIcono = variant === 'icon';
    const iconoIzquierdo = startIcon || (iconPosition === 'start' ? icon : null);
    const iconoDerecho = endIcon || (iconPosition === 'end' ? icon : null);
    const contenidoSoloIcono = iconoIzquierdo || iconoDerecho || children;
    const tieneEtiqueta =
        !esSoloIcono &&
        (typeof children === 'string' ? children.trim().length > 0 : children != null && children !== false);

    return (
        <button
            type={type}
            className={clasesBoton}
            disabled={estaDeshabilitado}
            aria-busy={estaCargando || undefined}
            onClick={manejarClic}
            {...props}
        >
            {esSoloIcono ? (
                estaCargando ? (
                    <span className={estilos.indicadorCarga} aria-hidden="true" />
                ) : (
                    contenidoSoloIcono != null && (
                        <span className={estilos.icono}>{contenidoSoloIcono}</span>
                    )
                )
            ) : (
                <>
                    {estaCargando ? (
                        <span className={estilos.indicadorCarga} aria-hidden="true" />
                    ) : (
                        iconoIzquierdo && <span className={estilos.icono}>{iconoIzquierdo}</span>
                    )}
                    {tieneEtiqueta && <span className={estilos.etiqueta}>{children}</span>}
                    {!estaCargando && iconoDerecho && <span className={estilos.icono}>{iconoDerecho}</span>}
                </>
            )}
        </button>
    );
}
