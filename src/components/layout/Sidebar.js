'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    CalendarDays,
    ChevronDown,
    ClipboardCheck,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    PanelLeftClose,
    PanelLeftOpen,
    School,
    Settings,
    Users,
} from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { navegacionPorRol } from '@/lib/navigation/sidebar-items';
import estilos from './Sidebar.module.css';

const iconosPorNombre = {
    calendario: CalendarDays,
    asistencia: ClipboardCheck,
    lista: ClipboardList,
    docente: GraduationCap,
    tablero: LayoutDashboard,
    aula: School,
    configuracion: Settings,
    usuarios: Users,
};

function estaRutaActiva(elemento, rutaActual) {
    if (rutaActual === elemento.href) return true;
    if (!elemento.children) return false;
    return elemento.children.some((hijo) => rutaActual === hijo.href);
}

function obtenerMenusAbiertosIniciales(secciones, rutaActual) {
    const menusAbiertos = {};

    for (const seccion of secciones) {
        for (const elemento of seccion.items) {
            if (elemento.children && estaRutaActiva(elemento, rutaActual)) {
                menusAbiertos[elemento.href] = true;
            }
        }
    }

    return menusAbiertos;
}

function ElementoSidebar({ item, pathname, collapsed, isOpen, onToggle, onExpandSidebar }) {
    const Icono = iconosPorNombre[item.icon];
    const tieneSubmenu = Array.isArray(item.children) && item.children.length > 0;
    const estaActivo = pathname === item.href;
    const tieneHijoActivo = tieneSubmenu && item.children.some((hijo) => pathname === hijo.href);

    if (!tieneSubmenu) {
        return (
            <Link
                className={`${estilos.enlace} ${estaActivo ? estilos.activo : ''}`}
                href={item.href}
                aria-current={estaActivo ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
            >
                <Icono className={estilos.iconoEnlace} aria-hidden="true" />
                <span className={estilos.textoEnlace}>{item.label}</span>
            </Link>
        );
    }

    const alHacerClicEnElemento = () => {
        if (collapsed) {
            onExpandSidebar();
            if (!isOpen) onToggle(item.href);
            return;
        }

        onToggle(item.href);
    };

    return (
        <div>
            <button
                type="button"
                className={`${estilos.enlace} ${estilos.botonSubmenu} ${tieneHijoActivo && !isOpen ? estilos.activo : ''}`}
                onClick={alHacerClicEnElemento}
                aria-expanded={collapsed ? false : isOpen}
                title={collapsed ? item.label : undefined}
            >
                <Icono className={estilos.iconoEnlace} aria-hidden="true" />
                <span className={estilos.textoEnlace}>{item.label}</span>
                <ChevronDown
                    className={`${estilos.flecha} ${isOpen ? estilos.flechaAbierta : ''}`}
                    aria-hidden="true"
                />
            </button>

            <div
                className={`${estilos.contenedorSubmenu} ${isOpen && !collapsed ? estilos.submenuAbierto : ''}`}
                aria-hidden={!isOpen || collapsed}
            >
                <div className={estilos.interiorSubmenu}>
                    <ul className={estilos.listaSubmenu}>
                        {item.children.map((hijo) => {
                            const hijoActivo = pathname === hijo.href;

                            return (
                                <li key={hijo.href}>
                                    <Link
                                        className={`${estilos.enlaceSubmenu} ${hijoActivo ? estilos.enlaceSubmenuActivo : ''}`}
                                        href={hijo.href}
                                        tabIndex={isOpen && !collapsed ? 0 : -1}
                                        aria-current={hijoActivo ? 'page' : undefined}
                                    >
                                        <span className={estilos.puntoSubmenu} aria-hidden="true" />
                                        <span className={estilos.textoEnlace}>{hijo.label}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default function Sidebar({
    role = 'admin',
    userName = 'Usuario',
    avatarSrc,
    className = '',
}) {
    const rutaActual = usePathname();
    const navegacion = navegacionPorRol[role] || navegacionPorRol.admin;
    const [barraContraida, setBarraContraida] = useState(false);
    const [menusAbiertos, setMenusAbiertos] = useState(() =>
        obtenerMenusAbiertosIniciales(navegacion.sections, rutaActual)
    );

    const alternarMenu = (ruta) => {
        setMenusAbiertos((menusAnteriores) => ({
            ...menusAnteriores,
            [ruta]: !menusAnteriores[ruta],
        }));
    };

    const claseBarraLateral = [estilos.barraLateral, barraContraida ? estilos.contraida : '', className]
        .filter(Boolean)
        .join(' ');

    return (
        <aside className={claseBarraLateral} aria-label={`Navegación de ${navegacion.roleLabel}`}>
            <div className={estilos.barraSuperior}>
                <Link className={estilos.marca} href={navegacion.homeHref} aria-label="TTUTIS, inicio">
                    <span className={estilos.marcaIcono} aria-hidden="true">
                        <span className={estilos.barrasMarca}>
                            <span />
                            <span />
                            <span />
                        </span>
                    </span>
                    <span className={estilos.nombreMarca}>TTUTIS</span>
                </Link>
                <button
                    className={estilos.botonContraer}
                    type="button"
                    onClick={() => setBarraContraida((estadoActual) => !estadoActual)}
                    aria-label={barraContraida ? 'Expandir menú' : 'Contraer menú'}
                    aria-expanded={!barraContraida}
                    title={barraContraida ? 'Expandir menú' : 'Contraer menú'}
                >
                    {barraContraida ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
                </button>
            </div>

            <nav className={estilos.navegacion} aria-label="Menú de navegación">
                {navegacion.sections.map((seccion) => (
                    <section className={estilos.seccion} key={seccion.label}>
                        <h2 className={estilos.tituloSeccion}>{seccion.label}</h2>
                        <ul className={estilos.listaEnlaces}>
                            {seccion.items.map((elemento) => (
                                <li key={elemento.href}>
                                    <ElementoSidebar
                                        item={elemento}
                                        pathname={rutaActual}
                                        collapsed={barraContraida}
                                        isOpen={Boolean(menusAbiertos[elemento.href])}
                                        onToggle={alternarMenu}
                                        onExpandSidebar={() => setBarraContraida(false)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </nav>

            <div className={estilos.zonaInferior}>
                {navegacion.footerItems.length > 0 && (
                    <nav className={estilos.navegacionInferior} aria-label="Opciones de cuenta">
                        <ul className={estilos.listaEnlaces}>
                            {navegacion.footerItems.map((elemento) => (
                                <li key={elemento.href}>
                                    <ElementoSidebar
                                        item={elemento}
                                        pathname={rutaActual}
                                        collapsed={barraContraida}
                                        isOpen={false}
                                        onToggle={alternarMenu}
                                        onExpandSidebar={() => setBarraContraida(false)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}

                <div className={estilos.cuenta}>
                    <h2 className={estilos.tituloSeccion}>Cuenta</h2>
                    <div className={estilos.perfil}>
                        <Avatar
                            className={estilos.avatarPerfil}
                            name={userName}
                            src={avatarSrc}
                            size="medium"
                            decorative
                        />
                        <div className={estilos.datosPerfil}>
                            <span className={estilos.nombrePerfil}>{userName}</span>
                            <span className={estilos.rolPerfil}>{navegacion.roleLabel}</span>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
