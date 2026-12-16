// Layout para la sección de profesor. Se encarga de verificar el acceso y mostrar el contexto de sesión.
import DashboardSession from '@/features/components/dashboard-session';
import { Suspense } from 'react';

export default function TeacherLayout({ children }) {
    return (
        <Suspense fallback={<p>Verificando tu acceso…</p>}>
            <DashboardSession role="TEACHER">{children}</DashboardSession>
        </Suspense>
    );
}
