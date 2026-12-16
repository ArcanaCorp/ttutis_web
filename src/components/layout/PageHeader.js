'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { obtenerMigasDePan } from '@/lib/navigation/sidebar-logic';
import estilos from './PageHeader.module.css';

export default function PageHeader({
    title,
    breadcrumbs,
    extraBreadcrumbs = [],
    role,
    actions,
    className = '',
}) {
    const rutaActual = usePathname();
    const migasBase = breadcrumbs ?? obtenerMigasDePan(rutaActual, role);
    const migasResueltas = extraBreadcrumbs.length > 0
        ? [...migasBase, ...extraBreadcrumbs]
        : migasBase;

    const tituloResuelto = title || migasResueltas[migasResueltas.length - 1]?.label || '';
    const clasesEncabezado = [estilos.encabezadoPagina, className]
        .filter(Boolean)
        .join(' ');

    return (
        <header className={clasesEncabezado}>
            {migasResueltas.length > 0 && (
                <nav className={estilos.migasDePan} aria-label="Ruta de navegación">
                    {migasResueltas.map((miga, indice) => {
                        const esUltima = indice === migasResueltas.length - 1;
                        return (
                            <span className={estilos.elementoMiga} key={`${miga.label}-${indice}`}>
                                {indice > 0 && <ChevronRight aria-hidden="true" />}
                                {miga.href && !esUltima ? (
                                    <Link href={miga.href}>{miga.label}</Link>
                                ) : (
                                    <span aria-current={esUltima ? 'page' : undefined}>{miga.label}</span>
                                )}
                            </span>
                        );
                    })}
                </nav>
            )}

            <div className={estilos.filaPrincipal}>
                <h1 className={estilos.titulo}>{tituloResuelto}</h1>
                {actions && <div className={estilos.acciones}>{actions}</div>}
            </div>
        </header>
    );
}
