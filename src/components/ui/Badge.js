import {
    CircleCheck,
    CircleMinus,
    CircleX,
    LoaderCircle,
    TriangleAlert,
} from 'lucide-react';
import estilos from './Badge.module.css';

const estados = {
    default: {
        etiqueta: 'Default',
        clase: estilos.estadoPredeterminado,
        Icono: CircleMinus,
    },
    processing: {
        etiqueta: 'Processing',
        clase: estilos.estadoProcesando,
        Icono: LoaderCircle,
    },
    success: {
        etiqueta: 'Success',
        clase: estilos.estadoExitoso,
        Icono: CircleCheck,
    },
    warning: {
        etiqueta: 'Warning',
        clase: estilos.estadoAdvertencia,
        Icono: TriangleAlert,
    },
    error: {
        etiqueta: 'Error',
        clase: estilos.estadoError,
        Icono: CircleX,
    },
};

const clasesPorVariante = {
    dot: estilos.punto,
    filled: estilos.relleno,
    outlined: estilos.contorno,
    outlinedDot: estilos.contornoConPunto,
};

export default function Badge({
    children,
    status = 'default',
    variant = 'dot',
    icon,
    className = '',
    ...props
}) {
    const configuracionEstado = estados[status] || estados.default;
    const claseVariante = clasesPorVariante[variant] || clasesPorVariante.dot;
    const IconoEstado = configuracionEstado.Icono;
    const mostrarIcono = variant === 'filled' || variant === 'outlined';
    const mostrarPunto = variant === 'dot' || variant === 'outlinedDot';

    const clasesInsignia = [
        estilos.insignia,
        configuracionEstado.clase,
        claseVariante,
        status === 'processing' && mostrarIcono && estilos.girando,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={clasesInsignia} {...props}>
            {mostrarPunto && <span className={estilos.puntoEstado} aria-hidden="true" />}
            {mostrarIcono && (
                <span className={estilos.icono} aria-hidden="true">
                    {icon || <IconoEstado />}
                </span>
            )}
            <span>{children ?? configuracionEstado.etiqueta}</span>
        </span>
    );
}
