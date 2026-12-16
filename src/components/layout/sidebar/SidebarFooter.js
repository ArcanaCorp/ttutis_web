import SidebarItem from './SidebarItem';
import SidebarProfile from './SidebarProfile';
import estilos from './Sidebar.module.css';

export default function SidebarFooter({
    items,
    pathname,
    collapsed,
    openMenus,
    onToggleMenu,
    onExpandSidebar,
    userName,
    avatarSrc,
    roleLabel,
}) {
    return (
        <div className={estilos.zonaInferior}>
            {items.length > 0 && (
                <nav className={estilos.navegacionInferior} aria-label="Opciones de cuenta">
                    <ul className={estilos.listaEnlaces}>
                        {items.map((elemento) => (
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
                </nav>
            )}

            <SidebarProfile
                userName={userName}
                avatarSrc={avatarSrc}
                roleLabel={roleLabel}
            />
        </div>
    );
}
