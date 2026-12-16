import { Bell } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { usuarioPruebaAdmin } from '@/lib/demo/header-data';
import estilos from './AppHeader.module.css';

export default function AppHeader({ user = usuarioPruebaAdmin }) {
    return (
        <header className={estilos.encabezadoAplicacion} aria-label="Accesos del usuario">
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
        </header>
    );
}
