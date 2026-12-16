import PageHeader from '@/components/layout/PageHeader';

export default function ListaAlumnos() {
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
