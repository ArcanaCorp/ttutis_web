import Link from 'next/link';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import {
    CalendarDays,
    ChevronDown,
    ClipboardCheck,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    School,
    Settings,
    Users,
} from 'lucide-react';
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

export default function SidebarItem({
    item,
    pathname,
    collapsed,
    isOpen,
    onToggle,
    onExpandSidebar,
}) {
    const [submenuFlotanteAbierto, establecerSubmenuFlotanteAbierto] = useState(false);
    const [posicionTooltip, establecerPosicionTooltip] = useState(null);
    const [posicionSubmenu, establecerPosicionSubmenu] = useState(null);
    const temporizadorCierre = useRef(null);
    const Icono = iconosPorNombre[item.icon];
    const tieneSubmenu = Array.isArray(item.children) && item.children.length > 0;
    const estaActivo = pathname === item.href;
    const tieneHijoActivo = tieneSubmenu && item.children.some((hijo) => pathname === hijo.href);

    useEffect(() => () => clearTimeout(temporizadorCierre.current), []);

    const cancelarCierreFlotante = () => {
        clearTimeout(temporizadorCierre.current);
    };

    const cerrarSubmenuFlotanteConRetardo = () => {
        clearTimeout(temporizadorCierre.current);
        temporizadorCierre.current = setTimeout(() => {
            establecerSubmenuFlotanteAbierto(false);
        }, 220);
    };

    const manejarEntradaPuntero = () => {
        cancelarCierreFlotante();
        establecerSubmenuFlotanteAbierto(true);
    };

    const posicionarSubmenuFlotante = (evento) => {
        const rectangulo = evento.currentTarget.getBoundingClientRect();
        establecerPosicionSubmenu({
            top: Math.max(8, Math.min(rectangulo.bottom + 2, window.innerHeight - 180)),
            left: rectangulo.right + 13,
        });
    };

    const mostrarTooltip = (evento) => {
        if (!collapsed) return;

        const rectangulo = evento.currentTarget.getBoundingClientRect();
        establecerPosicionTooltip({
            top: rectangulo.top + rectangulo.height / 2,
            left: rectangulo.right + 11,
        });
    };

    const ocultarTooltip = () => establecerPosicionTooltip(null);
    const salirDelElemento = () => {
        cerrarSubmenuFlotanteConRetardo();
        ocultarTooltip();
    };

    const contenidoTooltip = collapsed && posicionTooltip && typeof document !== 'undefined'
        ? createPortal(
            <span
                className={estilos.tooltipFlotante}
                style={{ top: posicionTooltip.top, left: posicionTooltip.left }}
                role="tooltip"
            >
                {item.label}
            </span>,
            document.body
        )
        : null;

    if (!tieneSubmenu) {
        return (
            <Link
                className={`${estilos.enlace} ${estaActivo ? estilos.activo : ''}`}
                href={item.href}
                aria-current={estaActivo ? 'page' : undefined}
                aria-label={collapsed ? item.label : undefined}
                onPointerEnter={mostrarTooltip}
                onPointerLeave={ocultarTooltip}
                onFocus={mostrarTooltip}
                onBlur={ocultarTooltip}
            >
                <Icono className={estilos.iconoEnlace} aria-hidden="true" />
                <span className={estilos.textoEnlace}>{item.label}</span>
            </Link>
        );
    }

    const alternarElemento = () => {
        if (collapsed) {
            onExpandSidebar();
            if (!isOpen) onToggle(item.href);
            return;
        }

        onToggle(item.href);
    };

    return (
        <div className={estilos.elementoNavegacion}>
            <button
                type="button"
                className={`${estilos.enlace} ${estilos.botonSubmenu} ${tieneHijoActivo && !isOpen ? estilos.activo : ''}`}
                onClick={alternarElemento}
                aria-expanded={collapsed ? undefined : isOpen}
                aria-haspopup={collapsed ? 'true' : undefined}
                aria-label={collapsed ? item.label : undefined}
                onPointerEnter={(evento) => {
                    if (collapsed) {
                        manejarEntradaPuntero();
                        posicionarSubmenuFlotante(evento);
                        mostrarTooltip(evento);
                    }
                }}
                onPointerLeave={collapsed ? salirDelElemento : undefined}
                onFocus={(evento) => {
                    if (collapsed) {
                        manejarEntradaPuntero();
                        posicionarSubmenuFlotante(evento);
                        mostrarTooltip(evento);
                    }
                }}
                onBlur={collapsed ? salirDelElemento : undefined}
            >
                <Icono className={estilos.iconoEnlace} aria-hidden="true" />
                <span className={estilos.textoEnlace}>{item.label}</span>
                <ChevronDown
                    className={`${estilos.flecha} ${isOpen ? estilos.flechaAbierta : ''}`}
                    aria-hidden="true"
                />
            </button>

            {!collapsed && <div
                className={`${estilos.contenedorSubmenu} ${isOpen ? estilos.submenuAbierto : ''}`}
                aria-hidden={!isOpen}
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
                                        tabIndex={collapsed || isOpen ? 0 : -1}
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
            </div>}
            {contenidoTooltip}
            {collapsed && submenuFlotanteAbierto && typeof document !== 'undefined' && createPortal(
                <div
                    className={estilos.submenuFlotante}
                    style={{
                        top: `${posicionSubmenu?.top ?? 8}px`,
                        left: `${posicionSubmenu?.left ?? 0}px`,
                    }}
                    onPointerEnter={manejarEntradaPuntero}
                    onPointerLeave={cerrarSubmenuFlotanteConRetardo}
                    onFocus={cancelarCierreFlotante}
                    onBlur={cerrarSubmenuFlotanteConRetardo}
                >
                    <ul className={estilos.listaSubmenuFlotante}>
                        {item.children.map((hijo) => {
                            const hijoActivo = pathname === hijo.href;

                            return (
                                <li key={hijo.href}>
                                    <Link
                                        className={`${estilos.enlaceSubmenu} ${estilos.enlaceSubmenuFlotante} ${hijoActivo ? estilos.enlaceSubmenuActivo : ''}`}
                                        href={hijo.href}
                                        aria-current={hijoActivo ? 'page' : undefined}
                                    >
                                        <span className={estilos.puntoSubmenu} aria-hidden="true" />
                                        <span>{hijo.label}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>,
                document.body
            )}
        </div>
    );
}
