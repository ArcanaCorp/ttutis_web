import { Bell } from 'lucide-react';
import Avatar from '../ui/Avatar';
import estilos from './AppHeader.module.css';

export default function AppHeader({ user = { name: 'Usuario' }, actions }) {
    return (
        <header className={estilos.encabezadoAplicacion} aria-label="Accesos del usuario">
            <span className={estilos.iconoNotificaciones} role="img" aria-label="Notificaciones">
                <Bell size={19} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className={estilos.datosUsuario}>
                <span>{user.name}</span>
                {user.institutionName && <small>{user.institutionName}</small>}
            </div>
            <Avatar
                className={estilos.avatarUsuario}
                name={user.name}
                src={user.avatarSrc}
                size="medium"
            />
            {actions}
        </header>
    );
}
