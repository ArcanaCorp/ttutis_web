import SidebarItem from './SidebarItem';
import estilos from './Sidebar.module.css';

export default function SidebarNavigation({
    sections,
    pathname,
    collapsed,
    openMenus,
    onToggleMenu,
    onExpandSidebar,
}) {
    return (
        <nav className={estilos.navegacion} aria-label="Menú de navegación">
            {sections.map((seccion) => (
                <section className={estilos.seccion} key={seccion.label}>
                    <h2 className={estilos.tituloSeccion}>{seccion.label}</h2>
                    <ul className={estilos.listaEnlaces}>
                        {seccion.items.map((elemento) => (
                            <li key={elemento.href}>
                                <SidebarItem
                                    item={elemento}
                                    pathname={pathname}
                                    collapsed={collapsed}
                                    isOpen={Boolean(openMenus[elemento.href])}
                                    onToggle={onToggleMenu}
                                    onExpandSidebar={onExpandSidebar}
                                />
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </nav>
    );
}
