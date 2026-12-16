// Página de listado general de estudiantes para administradores. Se encuentra en /admin/students.
import PageHeader from '@/components/layout/PageHeader';
import { requirePageRole } from '@/features/auth/guards';
import { Suspense } from 'react';

export default function ListaAlumnos() {
    return (
        <Suspense fallback={<p>Comprobando acceso…</p>}>
            <ListaAlumnosAutorizada />
        </Suspense>
    );
}

async function ListaAlumnosAutorizada() {
    await requirePageRole('ADMIN');
    return (
        <>
            <PageHeader
                title="Listado general de estudiantes"
                breadcrumbs={[
                    { label: 'Panel administrativo', href: '/admin' },
                    { label: 'Alumnos', href: '/admin/students' },
                    { label: 'Listado general' },
                ]}
            />
        </>
    )
}
