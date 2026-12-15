# TTUTIS — DAY 01

**Fecha:** 15 de diciembre de 2026  
**Proyecto:** TTUTIS  
**Objetivo:** Construcción de los fundamentos técnicos del MVP.

---

## 1. Objetivo del día

Preparar la infraestructura inicial de TTUTIS para comenzar el desarrollo de sus funcionalidades.

Al finalizar la jornada debemos tener:

- Conexión funcional con Supabase.
- Autenticación y gestión de sesiones.
- Base de datos multitenant inicial.
- Roles ADMIN y TEACHER.
- Políticas de seguridad RLS.
- Estructura visual inicial de ambas versiones.
- Componentes básicos reutilizables.

## 2. Asignación de tareas

# ANDY — Backend y autenticación

**Responsabilidad:** Configuración de Supabase y autenticación.

### Tareas

- [ ] Revisar la configuración de `src/lib/supabase/client.js`.
- [ ] Revisar la configuración de `src/lib/supabase/server.js`.
- [ ] Crear `src/lib/supabase/proxy.js`.
- [ ] Crear `src/proxy.js`.
- [ ] Implementar renovación de sesiones mediante cookies.
- [ ] Implementar función de login.
- [ ] Implementar función de logout.
- [ ] Implementar obtención del usuario autenticado desde servidor.
- [ ] Implementar validación de membresía y rol.
- [ ] Preparar redirección según rol ADMIN o TEACHER.

### Consideraciones

- Utilizar `@supabase/ssr`.
- No utilizar `service_role` en el navegador.
- No confiar en el rol enviado desde el cliente.
- Las operaciones sensibles deben ejecutarse en servidor.
- El proxy administra sesiones, no sustituye la autorización.
- Respetar las políticas RLS de Supabase.

### Entregables

- Autenticación conectada a Supabase.
- Login funcional.
- Logout funcional.
- Sesiones persistentes.
- Validación inicial de acceso.
- Redirección según rol.

---

# PABLO — Base de datos y seguridad

**Responsabilidad:** Diseño e implementación de la base de datos inicial.

### Tareas

- [ ] Crear tabla `institutions`.
- [ ] Crear tabla `profiles`.
- [ ] Crear tabla `memberships`.
- [ ] Definir los roles `ADMIN` y `TEACHER`.
- [ ] Crear relaciones y claves foráneas.
- [ ] Definir restricciones e índices necesarios.
- [ ] Habilitar RLS en las tablas.
- [ ] Crear políticas de aislamiento entre instituciones.
- [ ] Configurar permisos según membresía y rol.
- [ ] Crear trigger para registrar perfiles al crear usuarios.
- [ ] Preparar datos iniciales para pruebas.

### Modelo inicial

**institutions**
- id
- name
- slug
- created_at

**profiles**
- id (referencia a auth.users)
- full_name
- email
- created_at

**memberships**
- id
- institution_id
- user_id
- role (ADMIN / TEACHER)
- status
- created_at

### Consideraciones

- Un usuario puede tener membresías en diferentes instituciones.
- Cada membresía pertenece a una institución.
- Una membresía solo puede tener uno de los dos roles permitidos.
- Un usuario solo puede consultar datos de instituciones a las que tiene acceso.
- No confiar en identificadores enviados desde el cliente.
- No utilizar políticas RLS permisivas para facilitar las pruebas.

### Entregables

- Script SQL completo.
- Tablas y relaciones funcionales.
- Restricciones e índices.
- Políticas RLS.
- Trigger de creación de perfil.
- Pruebas de aislamiento entre instituciones.

---

# JUAN DIEGO — Frontend y diseño visual

**Responsabilidad:** Construcción de la interfaz inicial de TTUTIS.

### Tareas

**Configuración visual**

- [ ] Crear `src/styles/variables.css`.
- [ ] Configurar tipografía Outfit.
- [ ] Crear `src/styles/reset.css`.
- [ ] Crear `src/styles/components.css`.
- [ ] Importar correctamente los estilos globales.

**Componentes UI**

- [ ] Button.
- [ ] Input.
- [ ] Card.
- [ ] Badge.
- [ ] Avatar.

**Componentes estructurales**

- [ ] Sidebar.
- [ ] Navbar / Header.
- [ ] PageHeader.
- [ ] Estructura de navegación.

**Pantallas**

- [ ] Crear pantalla de login.
- [ ] Crear layout de ADMIN.
- [ ] Crear dashboard inicial de ADMIN.
- [ ] Crear layout de TEACHER.
- [ ] Crear dashboard inicial de TEACHER.

### Consideraciones

- Utilizar CSS puro.
- No utilizar Tailwind.
- No instalar librerías de componentes.
- Utilizar Lucide React para iconos.
- Mantener consistencia visual entre ADMIN y TEACHER.
- Evitar duplicación de componentes.
- Priorizar interfaces limpias y funcionales.

### Entregables

- Design system inicial.
- Componentes UI reutilizables.
- Layout administrativo.
- Layout docente.
- Login visualmente terminado.
- Dashboards iniciales.

---

## 3. Organización del trabajo

| Desarrollador | Área | Responsabilidad |
|---|---|---|
| Andy | Backend | Autenticación y sesiones |
| Pablo | Database | PostgreSQL y RLS |
| Juan Diego | Frontend | UI y layouts |

### Reglas de trabajo

1. Cada desarrollador trabaja en una rama independiente.
2. No modificar archivos asignados a otro desarrollador sin coordinación.
3. Utilizar commits descriptivos.
4. No instalar dependencias innecesarias.
5. No implementar funcionalidades fuera del alcance del día.
6. Probar cada tarea antes de abrir un Pull Request.
7. Integrar los cambios mediante Pull Requests hacia `main`.
8. Resolver conflictos antes de integrar los cambios.

### Convención de ramas

- `feat/auth-foundation`
- `feat/database-foundation`
- `feat/frontend-foundation`

### Convención de commits

- `feat: implement authentication`
- `feat: create initial database schema`
- `feat: create dashboard layouts`
- `fix: correct session handling`
- `style: configure global design system`

---

## 4. Criterios de aceptación

El trabajo del día se considera terminado cuando se cumplan los siguientes puntos:

### Backend

- [ ] Supabase conectado.
- [ ] Login funcional.
- [ ] Logout funcional.
- [ ] Sesión persistente.
- [ ] Validación de usuario y rol.
- [ ] Redirección según rol.

### Base de datos

- [ ] Tablas iniciales creadas.
- [ ] Relaciones correctas.
- [ ] Roles definidos.
- [ ] RLS habilitada.
- [ ] Aislamiento entre instituciones probado.

### Frontend

- [ ] Estilos globales configurados.
- [ ] Componentes UI creados.
- [ ] Login terminado.
- [ ] Layout ADMIN terminado.
- [ ] Layout TEACHER terminado.
- [ ] Dashboards iniciales disponibles.

### Integración

- [ ] Todos los PR revisados.
- [ ] Cambios integrados en `main`.
- [ ] Proyecto ejecuta sin errores.
- [ ] Variables de entorno documentadas.
- [ ] Sin dependencias innecesarias.

---

## 5. Fuera del alcance de hoy

No desarrollar todavía:

- Gestión de alumnos.
- Gestión de docentes.
- Gestión de aulas.
- Horarios.
- Asistencia.
- Evaluaciones.
- Calificaciones.
- Comunicaciones.
- Reportes.

Estos módulos se desarrollarán una vez que la infraestructura inicial esté terminada.

---

## 6. Resultado esperado

Al finalizar el día, TTUTIS debe contar con una base técnica funcional sobre la cual podamos construir los módulos del MVP.

**Prioridad:** seguridad, simplicidad, funcionamiento y código mantenible.

No buscamos construir una arquitectura compleja. Buscamos construir un producto real, funcional y vendible.