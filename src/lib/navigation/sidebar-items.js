export const navegacionPorRol = {
    admin: {
        roleLabel: 'Administrador',
        homeLabel: 'Panel administrativo',
        homeHref: '/admin',
        sections: [
            {
                label: 'Menú principal',
                items: [
                    { label: 'Dashboard', href: '/admin', icon: 'tablero' },
                    {
                        label: 'Alumnos',
                        href: '/admin/students',
                        icon: 'usuarios',
                        children: [
                            { label: 'Listado general', href: '/admin/students' },
                            { label: 'Matrículas', href: '/admin/students/enrollments' },
                        ],
                    },
                    { label: 'Docentes', href: '/admin/teachers', icon: 'docente' },
                    {
                        label: 'Aulas',
                        href: '/admin/classrooms',
                        icon: 'aula',
                        children: [
                            { label: 'Grados y secciones', href: '/admin/classrooms' },
                            { label: 'Asignaciones', href: '/admin/classrooms/assignments' },
                        ],
                    },
                    { label: 'Asistencia', href: '/admin/attendance', icon: 'asistencia' },
                    {
                        label: 'Evaluaciones',
                        href: '/admin/evaluations',
                        icon: 'lista',
                        children: [
                            { label: 'Exámenes', href: '/admin/evaluations' },
                            { label: 'Calificaciones', href: '/admin/evaluations/grades' },
                        ],
                    },
                ],
            },
        ],
        footerItems: [
            { label: 'Configuración', href: '/admin/settings', icon: 'configuracion' },
        ],
    },
    teacher: {
        roleLabel: 'Docente',
        homeLabel: 'Panel docente',
        homeHref: '/teacher',
        sections: [
            {
                label: 'Menú principal',
                items: [
                    { label: 'Dashboard', href: '/teacher', icon: 'tablero' },
                    { label: 'Horario', href: '/teacher/schedule', icon: 'calendario' },
                    {
                        label: 'Aulas',
                        href: '/teacher/classrooms',
                        icon: 'aula',
                        children: [
                            { label: 'Mis aulas', href: '/teacher/classrooms' },
                            { label: 'Cursos asignados', href: '/teacher/classrooms/courses' },
                        ],
                    },
                    { label: 'Alumnos', href: '/teacher/students', icon: 'usuarios' },
                    { label: 'Asistencia', href: '/teacher/attendance', icon: 'asistencia' },
                    {
                        label: 'Evaluaciones',
                        href: '/teacher/evaluations',
                        icon: 'lista',
                        children: [
                            { label: 'Mis evaluaciones', href: '/teacher/evaluations' },
                            { label: 'Registro de notas', href: '/teacher/evaluations/grades' },
                        ],
                    },
                ],
            },
        ],
        footerItems: [],
    },
};
