import AppHeader from '@/components/layout/AppHeader';

export default function ListaAlumnos() {
    return (
        <>
            <AppHeader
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
