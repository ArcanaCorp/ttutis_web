import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import PageTransition from './PageTransition';
import estilos from './DashboardShell.module.css';

export default function DashboardLayout({
    children,
    role = 'admin',
    user = { name: 'Usuario' },
    actions,
}) {
    return (
        <div className={estilos.panelPrincipal}>
            <Sidebar role={role} userName={user.name} avatarSrc={user.avatarSrc} />
            <main className={estilos.contenido}>
                <AppHeader user={user} actions={actions} />
                <PageTransition>{children}</PageTransition>
            </main>
        </div>
    );
}
