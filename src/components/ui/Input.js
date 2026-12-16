'use client';

import { useId } from 'react';
import estilos from './Input.module.css';

const clasesPorTamano = {
    small: estilos.pequeno,
    medium: estilos.mediano,
    large: estilos.grande,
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
    const idGenerado = useId();
    const idCampo = id || `input-${idGenerado}`;
    const idAyuda = helperText ? `${idCampo}-helper` : null;
    const idError = error ? `${idCampo}-error` : null;
    const { 'aria-describedby': descripcionExterna, ...propsCampo } = props;
    const descripcionAsociada = [descripcionExterna, idAyuda, idError]
        .filter(Boolean)
        .join(' ');

    const clasesContenedor = [
        estilos.contenedor,
        fullWidth && estilos.anchoCompleto,
        wrapperClassName,
    ]
        .filter(Boolean)
        .join(' ');

    const clasesCampo = [
        estilos.campo,
        clasesPorTamano[size] || clasesPorTamano.medium,
        error && estilos.conError,
        disabled && estilos.deshabilitado,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={clasesContenedor}>
            {label && (
                <label className={estilos.etiqueta} htmlFor={idCampo}>
                    {label}
                    {required && <span className={estilos.requerido} aria-hidden="true">*</span>}
                </label>
            )}

            <div className={clasesCampo}>
                {startIcon && <span className={estilos.icono}>{startIcon}</span>}
                <input
                    id={idCampo}
                    type={type}
                    className={[estilos.entrada, className].filter(Boolean).join(' ')}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={descripcionAsociada || undefined}
                    {...propsCampo}
                />
                {endIcon && <span className={estilos.icono}>{endIcon}</span>}
            </div>

            {helperText && !error && (
                <span className={estilos.textoAyuda} id={idAyuda}>
                    {helperText}
                </span>
            )}
            {error && (
                <span className={estilos.error} id={idError} role="alert">
                    {error}
                </span>
            )}
        </div>
    );
}
