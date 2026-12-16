'use client';

import { useState } from 'react';
import Image from 'next/image';
import estilos from './Avatar.module.css';

const tamanos = {
    small: { clase: estilos.pequeno, pixeles: 24 },
    medium: { clase: estilos.mediano, pixeles: 40 },
    large: { clase: estilos.grande, pixeles: 54 },
    extraLarge: { clase: estilos.extraGrande, pixeles: 64 },
};

function obtenerIniciales(nombre) {
    const palabras = nombre.trim().split(/\s+/).filter(Boolean);

    if (palabras.length === 0) return '?';
    if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase();

    return `${palabras[0][0]}${palabras[1][0]}`.toUpperCase();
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
    const [origenFallido, establecerOrigenFallido] = useState(null);
    const configuracionTamano = tamanos[size] || tamanos.medium;
    const mostrarImagen = Boolean(src) && origenFallido !== src;
    const inicialesVisibles = (initials || obtenerIniciales(name)).slice(0, 2).toUpperCase();
    const nombreAccesible = alt || (name ? `Avatar of ${name}` : 'User avatar');
    const clasesAvatar = [estilos.contenedorAvatar, configuracionTamano.clase, className]
        .filter(Boolean)
        .join(' ');

    return (
        <span
            className={clasesAvatar}
            role={decorative ? undefined : 'img'}
            aria-label={decorative ? undefined : nombreAccesible}
            aria-hidden={decorative || undefined}
            {...props}
        >
            {mostrarImagen ? (
                <Image
                    className={estilos.imagen}
                    src={src}
                    alt=""
                    width={configuracionTamano.pixeles}
                    height={configuracionTamano.pixeles}
                    unoptimized
                    onError={() => establecerOrigenFallido(src)}
                />
            ) : (
                <span className={estilos.iniciales} aria-hidden="true">
                    {inicialesVisibles}
                </span>
            )}
        </span>
    );
}
