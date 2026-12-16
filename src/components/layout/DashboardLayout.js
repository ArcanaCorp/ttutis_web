import Sidebar from '@/components/layout/sidebar/Sidebar';
import AppHeader from '@/components/layout/AppHeader';
import PageTransition from '@/components/layout/PageTransition';
import { usuarioPruebaAdmin, usuarioPruebaDocente } from '@/lib/demo/header-data';
import estilos from './DashboardShell.module.css';

export default function DashboardLayout({
    children,
    role = 'admin',
    userName,
    avatarSrc,
}) {
    const usuarioDemostracion = role === 'teacher' ? usuarioPruebaDocente : usuarioPruebaAdmin;
    const usuarioActual = {
        ...usuarioDemostracion,
        name: userName || usuarioDemostracion.name,
        avatarSrc: avatarSrc || usuarioDemostracion.avatarSrc,
    };

    return (
        <div className={estilos.panelPrincipal}>
            <Sidebar role={role} userName={usuarioActual.name} avatarSrc={usuarioActual.avatarSrc} />
            <main className={estilos.contenido}>
                <AppHeader user={usuarioActual} />
                <div className={estilos.contenidoPagina}>
                    <PageTransition>{children}</PageTransition>
                </div>
            </main>
        </div>
    );
}
