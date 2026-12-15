# TTUTIS

Plataforma web de gestión académica para instituciones educativas.

## 1. Descripción

TTUTIS es una aplicación web SaaS multitenant que permite a instituciones educativas gestionar sus operaciones académicas y administrativas desde una sola plataforma.

El MVP contempla únicamente dos roles:

- **ADMIN:** administra la información y operaciones de su institución.
- **TEACHER:** gestiona sus actividades académicas y sus aulas asignadas.

## 2. Stack tecnológico

- **Framework:** Next.js (App Router).
- **Lenguaje:** JavaScript.
- **Estilos:** CSS puro.
- **Base de datos:** Supabase PostgreSQL.
- **Autenticación:** Supabase Auth.
- **Seguridad:** Supabase Row Level Security (RLS).
- **Iconos:** Lucide React.

### Restricciones tecnológicas

- No utilizar TypeScript.
- No utilizar Tailwind CSS.
- No utilizar Redux, Zustand ni gestores de estado global innecesarios.
- No implementar microservicios.
- No crear capas de abstracción sin necesidad.
- No instalar dependencias sin una justificación funcional.
- No duplicar componentes, funciones ni lógica de negocio.

## 3. Arquitectura del proyecto

El proyecto utiliza una arquitectura pragmática organizada por responsabilidades.

```text
ttutis/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (admin)/
│   │   ├── (teacher)/
│   │   ├── layout.js
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── students/
│   │   ├── teachers/
│   │   ├── classrooms/
│   │   ├── attendance/
│   │   ├── evaluations/
│   │   └── communications/
│   │
│   ├── lib/
│   │   └── supabase/
│   │
│   └── styles/
│
├── .env.local
├── jsconfig.json
├── next.config.mjs
└── package.json
```

---

# 4. Responsabilidad de cada carpeta

## /public

Contiene archivos estáticos que Next.js sirve directamente.

**Únicamente:**
- Logotipos.
- Imágenes.
- Iconos estáticos.
- Fuentes locales.
- Recursos gráficos.

**No colocar:**
- Componentes React.
- Archivos JavaScript de lógica.
- Hojas CSS de componentes.

## /src/app

Es la capa de presentación y navegación de Next.js.

Aquí viven las rutas, páginas y layouts de la aplicación.

**Únicamente:**
- `page.js`: páginas de cada ruta.
- `layout.js`: estructuras compartidas de rutas.
- `loading.js`: estados de carga.
- `error.js`: manejo de errores de interfaz.
- `not-found.js`: página no encontrada.
- Archivos CSS propios de las páginas cuando corresponda.

No colocar consultas SQL, lógica de negocio extensa ni componentes reutilizables generales.

### /(auth)

Contiene las páginas relacionadas con autenticación.

- Login.
- Recuperación de contraseña.
- Cambio de contraseña.

### /(admin)

Contiene exclusivamente las rutas de la versión administrativa.

- Dashboard.
- Alumnos.
- Docentes.
- Aulas.
- Asistencia.
- Evaluaciones.
- Configuración.

### /(teacher)

Contiene exclusivamente las rutas de la versión docente.

- Dashboard.
- Horario.
- Aulas.
- Alumnos.
- Asistencia.
- Evaluaciones.

Los Route Groups `(auth)`, `(admin)` y `(teacher)` sirven para organizar rutas sin agregar esos nombres a las URLs.

## /src/components

Contiene componentes reutilizables de interfaz.

### /ui

Componentes visuales básicos e independientes.

Ejemplos:

- Button.
- Input.
- Select.
- Modal.
- Badge.
- Avatar.
- Card.
- Table.
- Dropdown.

**Regla:** estos componentes no deben conocer las reglas de negocio de TTUTIS.

### /layout

Componentes estructurales de la aplicación.

Ejemplos:

- Sidebar.
- Navbar.
- Header.
- Footer.
- PageHeader.
- DashboardLayout.

### /shared

Componentes reutilizables que combinan elementos visuales y tienen un propósito común en distintas funcionalidades.

Ejemplos:

- EmptyState.
- SearchBar.
- ConfirmDialog.
- DataTable.
- PageLoader.

No duplicar aquí componentes que ya pertenecen a `/ui` o `/layout`.

## /src/features

Contiene la lógica y los elementos propios de cada funcionalidad.

Cada módulo mantiene sus componentes, consultas, acciones y lógica de negocio.

### /auth

- Inicio y cierre de sesión.
- Obtención del usuario actual.
- Validación de acceso.
- Gestión de sesiones.

### /students

- Registro de alumnos.
- Edición de alumnos.
- Consulta de alumnos.
- Búsqueda y filtros.

### /teachers

- Registro de docentes.
- Edición de docentes.
- Consulta de docentes.
- Asignaciones docentes.

### /classrooms

- Gestión de grados.
- Gestión de secciones.
- Gestión de aulas.
- Asignación de alumnos y docentes.

### /attendance

- Registro de asistencia.
- Estados de asistencia.
- Consulta de registros.
- Reportes.

### /evaluations

- Creación de evaluaciones.
- Registro de calificaciones.
- Consulta de resultados.

### /communications

- Creación de anuncios.
- Edición de anuncios.
- Publicación.
- Destinatarios.

**Regla:** todo lo que pertenezca exclusivamente a una funcionalidad debe vivir dentro de su módulo.

Ejemplo:

```text
features/
└── students/
    ├── components/
    ├── actions.js
    ├── queries.js
    └── utils.js
```

No es obligatorio crear todas estas carpetas y archivos desde el inicio. Se crean únicamente cuando sean necesarios.

## /src/lib

Contiene configuraciones e integraciones técnicas compartidas.

No contiene funcionalidades académicas ni componentes visuales.

### /supabase

Contiene la configuración de conexión con Supabase.

- `client.js`: cliente para componentes del navegador.
- `server.js`: cliente para operaciones del servidor.

No crear múltiples clientes de Supabase sin una necesidad técnica.

## /src/styles

Contiene los estilos globales y las variables visuales del sistema.

### variables.css

- Colores.
- Tipografía.
- Espaciados.
- Bordes.
- Sombras.
- Radios.
- Variables de diseño.

### reset.css

- Normalización.
- Estilos base.
- Configuración general de elementos HTML.

### components.css

Únicamente estilos compartidos que no pertenecen a un componente o módulo específico.

Los estilos particulares deben permanecer junto a su componente o funcionalidad.

---

# 5. Reglas de organización

Para mantener el proyecto sencillo y ordenado, se establecen las siguientes reglas:

1. Cada archivo debe tener una responsabilidad clara.
2. No crear carpetas innecesarias.
3. No crear archivos genéricos para funciones que solo utiliza un módulo.
4. No duplicar consultas a Supabase.
5. No colocar lógica de negocio dentro de los componentes visuales.
6. Los componentes de `/components/ui` deben ser independientes de los módulos.
7. Los componentes específicos deben permanecer dentro de su correspondiente `/features`.
8. Las páginas de `/app` deben limitarse a componer la interfaz y conectar las funcionalidades necesarias.
9. Utilizar Server Components por defecto.
10. Utilizar Client Components únicamente cuando se necesite interactividad del navegador.
11. Las operaciones sensibles deben ejecutarse en el servidor.
12. Toda consulta debe respetar la institución del usuario autenticado.
13. RLS debe proteger los datos independientemente de las validaciones de la interfaz.
14. No introducir dependencias o patrones complejos sin una necesidad real.

# 6. Arquitectura multitenant

TTUTIS permite que diferentes instituciones utilicen la misma plataforma.

La información de cada institución debe permanecer aislada.

### Reglas fundamentales

- Cada institución tiene su propio identificador.
- Los usuarios acceden mediante membresías.
- Cada membresía pertenece a una institución.
- Cada membresía tiene uno de los dos roles permitidos: `ADMIN` o `TEACHER`.
- Un usuario solo puede acceder a información autorizada de su institución.
- Las políticas RLS deben verificar los permisos correspondientes.
- Nunca confiar exclusivamente en el identificador de institución enviado desde el navegador.

# 7. Convenciones de código

### JavaScript

- Utilizar archivos `.js` y `.jsx` cuando corresponda.
- Utilizar componentes funcionales.
- Preferir nombres descriptivos.
- Utilizar `camelCase` para funciones y variables.
- Utilizar `PascalCase` para componentes React.
- Evitar abreviaciones innecesarias.

### CSS

- Utilizar CSS puro.
- Mantener clases descriptivas.
- Evitar estilos globales innecesarios.
- Utilizar variables CSS para valores compartidos.
- Evitar duplicar reglas.

### Componentes

Cada componente debe resolver una responsabilidad concreta.

No crear componentes reutilizables hasta que exista una necesidad real de reutilización.

# 8. Variables de entorno

El archivo `.env.local` contiene las credenciales necesarias para conectar con Supabase.

Variables iniciales:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Las claves secretas deben permanecer exclusivamente en el servidor y nunca exponerse mediante variables `NEXT_PUBLIC_`.

No subir `.env.local` al repositorio.

# 9. Objetivo del MVP

El objetivo no es construir un ERP educativo completo.

El objetivo es entregar una plataforma funcional y comercializable que permita:

- Administrar instituciones educativas.
- Gestionar alumnos y docentes.
- Organizar grados, secciones y cursos.
- Registrar asistencia.
- Gestionar evaluaciones y calificaciones.
- Publicar comunicaciones.
- Permitir que los docentes trabajen desde su propia plataforma.

# 10. Filosofía de desarrollo

**Simplicidad antes que complejidad.**

TTUTIS debe construirse con soluciones directas, mantenibles y suficientemente buenas para producción.

No implementar funcionalidades futuras antes de necesitarlas.

No anticipar problemas que todavía no existen.

No agregar abstracciones por moda o por seguir patrones empresariales.

Cada decisión técnica debe responder a una necesidad concreta del producto.

**Construir únicamente lo necesario para tener un MVP funcional, seguro y vendible.**