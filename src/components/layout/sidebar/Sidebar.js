'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { navegacionPorRol } from '@/lib/navigation/sidebar-items';
import { obtenerMenusAbiertosIniciales } from '@/lib/navigation/sidebar-logic';
import SidebarNavigation from './SidebarNavigation';
import SidebarFooter from './SidebarFooter';
import estilos from './Sidebar.module.css';

export default function Sidebar({
    role = 'admin',
    userName = 'Usuario',
    avatarSrc,
    className = '',
}) {
    const rutaActual = usePathname();
    const navegacion = navegacionPorRol[role] || navegacionPorRol.admin;
    const [barraContraida, establecerBarraContraida] = useState(false);
    const [menusAbiertos, establecerMenusAbiertos] = useState(() =>
        obtenerMenusAbiertosIniciales(navegacion.sections, rutaActual)
    );

    const alternarMenu = (ruta) => {
        establecerMenusAbiertos((menusAnteriores) => ({
            ...menusAnteriores,
            [ruta]: !menusAnteriores[ruta],
        }));
    };

    const alternarBarraLateral = () => {
        establecerBarraContraida((estadoActual) => !estadoActual);
    };

    const clasesBarraLateral = [
        estilos.barraLateral,
        barraContraida ? estilos.contraida : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <aside className={clasesBarraLateral} aria-label={`Navegación de ${navegacion.roleLabel}`}>
            <div className={estilos.barraSuperior}>
                <Link className={estilos.marca} href={navegacion.homeHref} aria-label="TTUTIS, inicio">
                    <span className={estilos.nombreMarca}>TTUTIS</span>
                </Link>
                <button
                    className={estilos.botonContraer}
                    type="button"
                    onClick={alternarBarraLateral}
                    aria-label={barraContraida ? 'Expandir menú' : 'Contraer menú'}
                    aria-expanded={!barraContraida}
                    title={barraContraida ? 'Expandir menú' : 'Contraer menú'}
                >
                    {barraContraida ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
                </button>
            </div>

            <SidebarNavigation
                sections={navegacion.sections}
                pathname={rutaActual}
                collapsed={barraContraida}
                openMenus={menusAbiertos}
                onToggleMenu={alternarMenu}
                onExpandSidebar={() => establecerBarraContraida(false)}
            />

            <SidebarFooter
                items={navegacion.footerItems}
                pathname={rutaActual}
                collapsed={barraContraida}
                openMenus={menusAbiertos}
                onToggleMenu={alternarMenu}
                onExpandSidebar={() => establecerBarraContraida(false)}
                userName={userName}
                avatarSrc={avatarSrc}
                roleLabel={navegacion.roleLabel}
            />
        </aside>
    );
}
