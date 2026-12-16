// Layout para la sección de profesor. Se encarga de verificar el acceso y mostrar el contexto de sesión.
import PageHeader from '@/components/layout/PageHeader';
import { requirePageRole } from '@/features/auth/guards';
import SessionPanel from '@/features/components/session-panel';
import { Suspense } from 'react';

export default function TeacherDashboardPage() {
    return (
        <section>
        <PageHeader title="Panel docente" />
        <Suspense fallback={<p>Cargando sesión…</p>}>
            <TeacherSessionInfo />
        </Suspense>
        </section>
    );
}

async function TeacherSessionInfo() {
    const session = await requirePageRole('TEACHER');
    return <SessionPanel session={session} />;
}
