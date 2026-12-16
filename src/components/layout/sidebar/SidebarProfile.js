import Avatar from '@/components/ui/Avatar';
import estilos from './Sidebar.module.css';

export default function SidebarProfile({ userName, avatarSrc, roleLabel }) {
    return (
        <div className={estilos.cuenta}>
            <h2 className={estilos.tituloSeccion}>Cuenta</h2>
            <div className={estilos.perfil}>
                <Avatar
                    className={estilos.avatarPerfil}
                    name={userName}
                    src={avatarSrc}
                    size="medium"
                    decorative
                />
                <div className={estilos.datosPerfil}>
                    <span className={estilos.nombrePerfil}>{userName}</span>
                    <span className={estilos.rolPerfil}>{roleLabel}</span>
                </div>
            </div>
        </div>
    );
}
