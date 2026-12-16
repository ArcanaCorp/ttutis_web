# Guía de uso del sistema visual y los layouts de TTUTIS

Esta guía describe los componentes de interfaz y estructura que existen actualmente en el proyecto, sus props y ejemplos para usarlos desde las páginas. Los nombres de props y variantes se mantienen en inglés; la lógica interna de los componentes y la configuración de navegación usan nombres en español.

> La guía refleja el estado actual del frontend. El login, los datos del usuario, las notificaciones y las tarjetas de resumen todavía incluyen comportamiento o datos de demostración. El menú por rol organiza la interfaz, pero no reemplaza la autorización del servidor ni las políticas RLS.

## 1. Estructura relacionada

```text
src/
├── app/
│   ├── (auth)/login/             # Pantalla de inicio de sesión
│   ├── (admin)/admin/            # Rutas administrativas
│   ├── (teacher)/teacher/        # Rutas docentes
│   ├── components/               # Galería visual en /components
│   ├── layout.js                 # Tipografía y estilos globales
│   └── page.js                   # Redirección inicial a /login
├── components/
│   ├── auth/components/          # LoginScreen
│   ├── layout/                   # DashboardLayout, AppHeader, PageHeader
│   │   └── sidebar/              # Sidebar modular y estilos
│   └── ui/                       # Button, Input, Card, Badge, Avatar
├── lib/
│   ├── demo/header-data.js       # Usuario de prueba para el header y sidebar
│   └── navigation/               # Menús por rol y lógica de navegación
└── styles/
    ├── variables.css            # Tokens visuales globales
    ├── reset.css                # Normalización base
    └── components.css           # Reglas compartidas entre componentes
```

Los estilos propios de cada componente viven junto a este en archivos `*.module.css`. `components.css` se reserva para reglas realmente compartidas; no es el lugar para poner todos los estilos de Button, Card u otros componentes.

## 2. Estilos globales y tokens

`../src/app/layout.js` importa `variables.css`, `reset.css`, `components.css` y `globals.css`, y configura la fuente Outfit. No hay que volver a importar estos archivos en cada página.

Los tokens principales están en `../src/styles/variables.css`:

| Token | Uso actual |
| --- | --- |
| `--color-default` (`#3f3f46`) | Color neutral de controles |
| `--color-primary` (`#2e6b66`) | Color principal del producto |
| `--color-secondary` (`#9353d3`) | Color secundario |
| `--color-success` (`#17c964`) | Estado exitoso |
| `--color-warning` (`#f5a524`) | Advertencia |
| `--color-danger` (`#f31260`) | Error o acción peligrosa |
| `--color-on-*` | Color de texto/icono sobre cada color |
| `--color-text` (`#1f2937`) | Texto principal |
| `--color-background` / `--color-surface` (`#ffffff`) | Fondo global y superficie de tarjetas/contenido |
| `--color-surface-muted` (`#f4f4f5`) | Superficie secundaria o hover |
| `--color-border` (`#d4d4d8`) | Bordes neutrales |
| `--gradient-sidebar-glass` | Degradado del shell y sidebar |
| `--font-family-sans` | Fuente Outfit con fuentes de respaldo |
| `--space-*` | Escala base de espacios |
| `--radius-*` | Radios de borde compartidos |

También existen tokens para tonos y líneas de las tarjetas (`--color-card-*`, `--color-line-*`) y sombras de Button. Para cambiar la identidad visual general, se deben ajustar primero los tokens, evitando repetir valores de color en cada módulo.

### ¿Qué es `variables.css` y cómo se reutiliza?

El archivo declara **custom properties de CSS** dentro de `:root`, por lo que quedan disponibles globalmente después de importarlo desde el layout raíz. Un componente puede consumirlas desde su CSS Module con `var(--nombre-del-token)`:

```css
.botonPrimario {
  background: var(--color-primary);
  color: var(--color-on-primary);
  border-radius: var(--radius-md);
}
```

Así los componentes comparten los mismos valores de color, radio, espacio, tipografía y sombra. Si se actualiza `--color-primary` en un solo lugar, todos los estilos que usan ese token reciben el nuevo color. `variables.css` define valores reutilizables; cada CSS Module decide cómo aplicarlos a su componente. No se deben crear allí selectores específicos como `.boton`, `.tarjeta` o `.sidebar`.

### ¿Qué son props y variantes?

Las **props** son propiedades que el componente recibe de quien lo usa. Permiten configurar su contenido, apariencia y comportamiento sin duplicar el componente. En `<Button color="primary" size="large">Enviar</Button>`, `color` y `size` son props; `Enviar` es el contenido enviado por `children`.

Una **variante** es un conjunto de estilos o una presentación predefinida del mismo componente. Por ejemplo, `variant="solid"` y `variant="ghost"` siguen siendo Button, pero se muestran distinto. Las props visuales se combinan: `color` define el color semántico, `variant` la presentación, `size` las dimensiones y `radius` el redondeo. Esos valores seleccionan clases de `Button.module.css`, que consumen los tokens globales donde corresponda.

Las props de comportamiento, como `onClick`, `loading` y `disabled`, controlan interacción. Otras props HTML estándar (`type`, `aria-label`, `name`) se pasan al elemento nativo del componente.

## 3. Componentes UI

Cada componente se importa desde `@/components/ui/...`. Los iconos se toman de **Lucide React**, la librería de iconos instalada en el proyecto. Se importa únicamente el icono que se necesita y se renderiza como componente React, por ejemplo `import { Plus } from 'lucide-react'` y `<Plus size={16} />`.

### 3.1 Button

Archivo: `../src/components/ui/Button.js` y `Button.module.css`.

```jsx
import { Bell, Plus, Trash2 } from 'lucide-react';
import Button from '@/components/ui/Button';

<>
<Button
  color="primary"
  variant="solid"
  size="medium"
  radius="medium"
  startIcon={<Plus size={16} aria-hidden="true" />}
  onClick={guardarCambios}
>
  Guardar cambios
</Button>

<Button color="secondary" variant="bordered" endIcon={<Bell size={16} aria-hidden="true" />}>
  Notificaciones
</Button>

<Button
  variant="icon"
  color="danger"
  icon={<Trash2 size={18} aria-hidden="true" />}
  aria-label="Eliminar registro"
/>
</>
```

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `children` | ReactNode | Texto o contenido del botón. |
| `size` | `small`, `medium`, `large` | Tamaño. Default: `medium`. |
| `radius` | `full`, `large`, `medium`, `small`, `none` | Redondeo. Default: `medium`. |
| `color` | `default`, `primary`, `secondary`, `success`, `warning`, `danger` | Color semántico. Default: `default`. |
| `variant` | `solid`, `faded`, `bordered`, `light`, `flat`, `ghost`, `shadow`, `icon` | Apariencia. Default: `solid`; `icon` muestra un control cuadrado solo con icono. |
| `loading` | boolean | Fuerza el indicador de carga y deshabilita el botón. |
| `disabled` | boolean | Deshabilita el botón. |
| `startIcon`, `endIcon` | ReactNode | Icono al inicio o al final del texto. |
| `icon` | ReactNode | Icono alternativo; su lado se define con `iconPosition`. |
| `iconPosition` | `start`, `end` | Posición de `icon`. Default: `start`. |
| `fullWidth` | boolean | Ocupa el ancho disponible. Default: `false`. |
| `type` | atributo HTML de button | Default: `button`. Usa `submit` dentro de un formulario que debe enviarse. |
| `onClick` | función | Maneja el clic. Si devuelve una Promise, Button activa el loader hasta que se resuelva o rechace. |
| `className` | string | Clase adicional para composición de estilos. |
| `...props` | atributos HTML de button | Se pasan al elemento `<button>`, por ejemplo `aria-label`. |

Ejemplo de carga automática:

```jsx
<Button color="primary" onClick={async () => await guardarCambios()}>
  Guardar
</Button>
```

El loader se activa porque el handler devuelve la Promise. Si se usa `loading` manualmente, el estado lo controla quien utiliza el componente.

Más combinaciones frecuentes:

```jsx
// Botón pequeño, redondeado y de ancho automático
<Button size="small" radius="full" color="success" variant="light">
  Confirmar
</Button>

// Acción secundaria deshabilitada
<Button color="default" variant="bordered" disabled>
  No disponible
</Button>

// Botón de envío de formulario a ancho completo
<Button type="submit" color="primary" size="large" fullWidth>
  Iniciar sesión
</Button>

// Estado de carga controlado por el componente padre
<Button loading color="primary">
  Procesando
</Button>
```

Para iconos de Lucide, se recomienda indicar un tamaño explícito y usar `aria-hidden="true"` cuando el botón ya tenga texto visible. En un botón solo con icono, pasa `aria-label` para describir su acción.

### 3.2 Input

Archivo: `../src/components/ui/Input.js` y `Input.module.css`.

```jsx
import { Mail } from 'lucide-react';
import Input from '@/components/ui/Input';

<Input
  name="email"
  type="email"
  label="Correo electrónico"
  placeholder="nombre@institucion.edu"
  startIcon={<Mail size={16} />}
  helperText="Usa el correo registrado en tu institución"
  required
/>
```

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `label` | string | Etiqueta asociada al campo. |
| `helperText` | string | Texto de ayuda debajo del campo; se oculta si hay `error`. |
| `error` | string | Mensaje de error y estado accesible `aria-invalid`. |
| `startIcon`, `endIcon` | ReactNode | Iconos dentro del campo. |
| `variant` | `default`, `password` | `password` activa el botón para mostrar/ocultar la contraseña. También se activa si `type="password"`. |
| `size` | `small`, `medium`, `large` | Tamaño. Default: `medium`. |
| `fullWidth` | boolean | El contenedor ocupa todo el ancho. Default: `true`. |
| `id` | string | Identificador del input. Se genera uno si no se proporciona. |
| `type` | tipo HTML de input | Default: `text`; admite los tipos nativos como `email`, `number` o `password`. |
| `disabled`, `required` | boolean | Estado nativo del campo. |
| `className` | string | Clase adicional aplicada al input. |
| `wrapperClassName` | string | Clase adicional aplicada al contenedor exterior. |
| `...props` | atributos HTML de input | Por ejemplo `name`, `placeholder`, `autoComplete`, `value`, `onChange` y `aria-describedby`. |

### 3.3 Card

Archivo: `../src/components/ui/Card.js` y `Card.module.css`. Es una tarjeta de resumen con título, valor, tendencia y una línea SVG de datos. `chartData` solo dibuja la línea; no conecta una fuente de datos.

```jsx
import Card from '@/components/ui/Card';

<Card
  title="Alumnos matriculados"
  value="1,248"
  change="+8%"
  tone="income"
  trend="up"
  chartData={[12, 16, 14, 21, 25]}
  onMenuClick={abrirOpciones}
/>
```

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `title` | string | Título y texto accesible del gráfico. |
| `value` | ReactNode | Valor destacado. |
| `change` | ReactNode | Texto que resume el cambio, por ejemplo `+8%`. |
| `tone` | `income`, `expense`, `savings` | Paleta de la tarjeta. Default: `income`. |
| `trend` | `up`, `down` | Icono y color de tendencia. Default: `up`. |
| `chartData` | number[] | Puntos de la línea. Default: una serie de demostración. Se necesitan al menos dos valores para dibujarla. |
| `onMenuClick` | función | Acción del botón de opciones. |
| `menuLabel` | string | Etiqueta accesible del botón de opciones. Default: `Mas opciones`. |
| `className` | string | Clase adicional para composición. |

Los nombres `income`, `expense` y `savings` son los tonos visuales disponibles actualmente; se pueden reutilizar para métricas académicas, o añadir tonos específicos si el diseño lo requiere.

### 3.4 Badge

Archivo: `../src/components/ui/Badge.js` y `Badge.module.css`.

```jsx
import Badge from '@/components/ui/Badge';

<Badge status="success" variant="outlined">Asistencia registrada</Badge>
<Badge status="processing" variant="filled">Guardando</Badge>
```

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `status` | `default`, `processing`, `success`, `warning`, `error` | Estado semántico y color. Default: `default`. |
| `variant` | `dot`, `filled`, `outlined`, `outlinedDot` | Presentación. `dot` y `outlinedDot` muestran punto; `filled` y `outlined` muestran icono. Default: `dot`. |
| `children` | ReactNode | Etiqueta. Si se omite, se usa una etiqueta inglesa predefinida por `status`. |
| `icon` | ReactNode | Reemplaza el icono predeterminado en variantes que muestran icono. |
| `className` | string | Clase adicional. |
| `...props` | atributos HTML de span | Se pasan al `<span>` raíz. |

El icono de `processing` gira cuando la variante muestra icono (`filled` u `outlined`). Para una interfaz en español, conviene proporcionar `children` con el texto deseado.

### 3.5 Avatar

Archivo: `../src/components/ui/Avatar.js` y `Avatar.module.css`.

```jsx
import Avatar from '@/components/ui/Avatar';

<Avatar name="María Fernanda López" src="/usuarios/maria.jpg" size="large" />
<Avatar name="Ana Martínez" size="medium" />
```

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `name` | string | Nombre usado para iniciales y etiqueta accesible. Default: vacío. |
| `src` | string | URL o ruta de imagen. Si falla la carga, se muestran iniciales. |
| `initials` | string | Iniciales personalizadas; se muestran hasta dos caracteres. |
| `size` | `small`, `medium`, `large`, `extraLarge` | Tamaños actuales: 24, 40, 54 y 64 px. Default: `medium`. |
| `alt` | string | Etiqueta accesible personalizada. |
| `decorative` | boolean | Oculta el avatar al árbol accesible cuando el nombre ya se comunica por otro medio. |
| `className` | string | Clase adicional. |
| `...props` | atributos HTML de span | Se pasan al contenedor. |

Si no hay imagen o esta falla, se calculan iniciales del nombre. Si se usa una imagen remota, revisar la configuración de Next.js y el origen de la imagen según el modo de carga de la aplicación.

## 4. Layout y navegación

### 4.1 DashboardLayout

Archivo: `../src/components/layout/DashboardLayout.js` y `DashboardShell.module.css`.

`DashboardLayout` compone el Sidebar, `AppHeader` y el área de páginas. En escritorio fija el shell a la altura del viewport: el sidebar y el área de páginas tienen scroll independiente. En móvil vuelve al flujo normal de la página.

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `children` | ReactNode | Página que se mostrará dentro del área principal. |
| `role` | `admin`, `teacher` | Selecciona la navegación y usuario de demostración. Default: `admin`. |
| `userName` | string | Reemplaza el nombre de demostración. |
| `avatarSrc` | string | Reemplaza el avatar de demostración. |

Las rutas por rol ya lo usan en sus layouts:

```jsx
// src/app/(admin)/admin/layout.js
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function AdminLayout({ children }) {
  return <DashboardLayout role="admin">{children}</DashboardLayout>;
}
```

```jsx
// src/app/(teacher)/teacher/layout.js
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function TeacherLayout({ children }) {
  return <DashboardLayout role="teacher">{children}</DashboardLayout>;
}
```

Por eso las páginas internas no deben volver a importar Sidebar o `AppHeader`; solo componen el contenido de su ruta.

### 4.2 Sidebar

Archivos públicos: `../src/components/layout/sidebar/Sidebar.js` y `Sidebar.module.css`.

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `role` | `admin`, `teacher` | Lee los elementos definidos en `../src/lib/navigation/sidebar-items.js`. Default: `admin`. |
| `userName` | string | Nombre que se muestra en el perfil inferior. Default: `Usuario`. |
| `avatarSrc` | string | Imagen del perfil. |
| `className` | string | Clase CSS adicional. |

El sidebar maneja internamente el estado expandido/contraído, abre submenús de la ruta activa y resalta la ruta actual. Contraído, muestra tooltips y paneles flotantes para los submenús; estos se renderizan fuera del contenedor con scroll para no ser recortados.

La estructura del menú se mantiene fuera de la UI en `../src/lib/navigation/sidebar-items.js`. Cada rol tiene `roleLabel`, `homeHref`, `sections` y `footerItems`. Una sección tiene `label` y `items`; cada item puede incluir `label`, `href`, `icon` y `children`:

```js
{
  label: 'Alumnos',
  href: '/admin/students',
  icon: 'usuarios',
  children: [
    { label: 'Listado general', href: '/admin/students' },
    { label: 'Matrículas', href: '/admin/students/enrollments' },
  ],
}
```

Los iconos se eligen mediante los nombres reconocidos por `iconosPorNombre` en `SidebarItem.js`. Para añadir uno, se importa desde `lucide-react` y se agrega al mapa. La lógica de coincidencia de rutas y breadcrumbs está separada en `../src/lib/navigation/sidebar-logic.js`.

Los subcomponentes `SidebarNavigation`, `SidebarItem`, `SidebarFooter` y `SidebarProfile` son piezas internas de la composición. Normalmente se utiliza `Sidebar` como entrada pública.

Sus contratos internos son:

| Componente interno | Props | Uso |
| --- | --- | --- |
| `SidebarNavigation` | `sections`, `pathname`, `collapsed`, `openMenus`, `onToggleMenu`, `onExpandSidebar` | Dibuja las secciones principales y entrega el estado/control de cada item. |
| `SidebarItem` | `item`, `pathname`, `collapsed`, `isOpen`, `onToggle`, `onExpandSidebar` | Dibuja un enlace o un item con submenú, estado activo, tooltip y panel flotante. |
| `SidebarFooter` | `items`, `pathname`, `collapsed`, `openMenus`, `onToggleMenu`, `onExpandSidebar`, `userName`, `avatarSrc`, `roleLabel` | Dibuja opciones inferiores y el perfil. |
| `SidebarProfile` | `userName`, `avatarSrc`, `roleLabel` | Dibuja solo el resumen del usuario en el pie del sidebar. |

Estas piezas se importan internamente desde `Sidebar.js`; sus props de callbacks (`onToggleMenu`, `onExpandSidebar`, `onToggle`) son funciones que el Sidebar proporciona. No hace falta instanciarlas desde una página.

> El valor `role` solo controla qué menú pinta la interfaz. La autorización real debe validarse del lado servidor y en Supabase RLS.

### 4.3 AppHeader

Archivo: `../src/components/layout/AppHeader.js` y `AppHeader.module.css`.

Es la barra compacta de utilidades del usuario, ubicada arriba a la derecha del panel. No es el encabezado de cada página.

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `user` | `{ name, avatarSrc }` | Datos del avatar mostrado. Si se omite, usa `usuarioPruebaAdmin`. |

```jsx
<AppHeader user={{ name: 'Ana Martínez', avatarSrc: '/usuarios/ana.jpg' }} />
```

Actualmente el botón de notificaciones es solo visual: no abre una bandeja ni consulta notificaciones. Los valores de usuario predeterminados vienen de `../src/lib/demo/header-data.js` y son datos de prueba.

### 4.4 PageHeader

Archivo: `../src/components/layout/PageHeader.js` y `PageHeader.module.css`.

Se coloca dentro de la página para mostrar breadcrumbs, el título propio de esa ruta y acciones opcionales. Este es el encabezado de página mencionado en los requisitos; `AppHeader` cumple otra función.

| Prop | Tipo / valores | Descripción |
| --- | --- | --- |
| `title` | string | Título principal. Si se omite, se intenta usar el último breadcrumb. |
| `breadcrumbs` | `{ label, href? }[]` | Reemplaza la ruta de breadcrumbs inferida automáticamente. |
| `extraBreadcrumbs` | `{ label, href? }[]` | Agrega elementos al final de las migas inferidas o proporcionadas. |
| `role` | `admin`, `teacher` | Ayuda a resolver las migas para una ruta. Si se omite, se infiere de la URL. |
| `actions` | ReactNode | Botones u otros controles alineados a la derecha del título. |
| `className` | string | Clase adicional para composición. |

Ejemplo manual:

```jsx
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';

<PageHeader
  title="Listado general de estudiantes"
  breadcrumbs={[
    { label: 'Panel administrativo', href: '/admin' },
    { label: 'Alumnos', href: '/admin/students' },
    { label: 'Listado general' },
  ]}
  actions={<Button color="primary">Nuevo alumno</Button>}
/>
```

Si no se pasa `breadcrumbs`, el componente utiliza `obtenerMigasDePan()` con la ruta actual.

### 4.5 PageTransition

Archivo: `../src/components/layout/PageTransition.js` y `PageTransition.module.css`.

Lo usa internamente `DashboardLayout` para volver a montar y animar el contenido al cambiar de ruta. Su única prop pública es `children`; no hace falta agregarlo manualmente en cada página.

## 5. Login y rutas

`../src/app/page.js` redirige `/` a `/login`. El route group `src/app/(auth)/login/page.js` presenta `LoginScreen`; los grupos entre paréntesis organizan rutas y no forman parte de la URL.

`LoginScreen` no recibe props. Usa `Input` y `Button`, muestra la ilustración educativa y ofrece campos de correo y contraseña. Por ahora, `simularInicioSesion()` solo espera 1.2 segundos para mostrar el loader; todavía no autentica contra Supabase. No se debe interpretar como validación real ni como control de acceso.

Ejemplo simplificado de composición de una página administrativa:

```jsx
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';

export default function AdminPage() {
  return (
    <section>
      <PageHeader title="Panel administrativo" />
      <Card title="Alumnos matriculados" value="1,248" change="+8%" />
    </section>
  );
}
```

## 6. Convenciones para mantener el sistema

1. Mantener props y valores de variantes en inglés, como `size="large"` y `variant="outlined"`.
2. Mantener funciones, variables locales y configuración de navegación en español cuando sean lógica propia del proyecto.
3. Mantener cada estilo particular en el CSS Module de su componente.
4. Añadir a `variables.css` los valores visuales que deban compartirse entre varios componentes.
5. No poner lógica académica ni permisos dentro de Button, Input, Card, Badge o Avatar.
6. No importar de nuevo Sidebar o `AppHeader` en cada page; ya están incluidos en `DashboardLayout`.
7. Usar `PageHeader` en la página cuando se necesiten título, breadcrumbs o acciones.
8. Usar Server Components por defecto; los componentes que necesitan estado o eventos ya declaran la frontera cliente donde corresponde.
9. Los datos de ejemplo deben sustituirse por datos reales cuando el backend esté integrado.

