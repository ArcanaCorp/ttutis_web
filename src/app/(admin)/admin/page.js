//Se encarga de la ejecución de la página administrativa principal, que se encuentra en /admin.
import { requirePageRole } from "@/features/auth/guards";
import PageHeader from '@/components/layout/PageHeader';
import SessionPanel from '@/features/components/session-panel';
import { Suspense } from 'react';


export default function AdminDashboardPage() {
 return (
        <section>
            <PageHeader title="Panel administrativo" />
            <Suspense fallback={<p>Cargando sesión…</p>}>
                <AdminSessionInfo />
            </Suspense>
         </section>
    );
}

async function AdminSessionInfo() {
    const session = await requirePageRole('ADMIN');
    return <SessionPanel session={session} />;
}
