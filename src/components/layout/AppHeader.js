import { Bell, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Avatar from '@/components/ui/Avatar';
import { usuarioPruebaAdmin } from '@/lib/demo/header-data';
import estilos from './AppHeader.module.css';

export default function AppHeader({
    title,
    breadcrumbs = [],
    actions,
    user = usuarioPruebaAdmin,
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
                <div className={estilos.controles}>
                    {actions && <div className={estilos.acciones}>{actions}</div>}
                    <span className={estilos.iconoNotificaciones} role="img" aria-label="Notificaciones nuevas">
                        <Bell size={19} strokeWidth={1.8} aria-hidden="true" />
                        <span className={estilos.puntoNotificacion} aria-hidden="true" />
                    </span>
                    <Avatar
                        className={estilos.avatarUsuario}
                        name={user.name}
                        src={user.avatarSrc}
                        size="medium"
                    />
                </div>
            </div>
        </header>
    );
}
