import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import estilos from './PageHeader.module.css';

export default function PageHeader({
    title,
    breadcrumbs = [],
    actions,
    className = '',
}) {
    return (
        <header className={[estilos.encabezadoPagina, className].filter(Boolean).join(' ')}>
            {breadcrumbs.length > 0 && (
                <nav className={estilos.migasDePan} aria-label="Ruta de navegación">
                    {breadcrumbs.map((miga, indice) => (
                        <span className={estilos.elementoMiga} key={`${miga.label}-${indice}`}>
                            {indice > 0 && <ChevronRight aria-hidden="true" />}
                            {miga.href ? (
                                <Link href={miga.href}>{miga.label}</Link>
                            ) : (
                                <span aria-current="page">{miga.label}</span>
                            )}
                        </span>
                    ))}
                </nav>
            )}

            <div className={estilos.filaPrincipal}>
                <h1 className={estilos.titulo}>{title}</h1>
                {actions && <div className={estilos.acciones}>{actions}</div>}
            </div>
        </header>
    );
}
