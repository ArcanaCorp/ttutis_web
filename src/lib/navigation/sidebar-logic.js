import { navegacionPorRol } from './sidebar-items';

export function estaRutaActiva(elemento, rutaActual) {
    if (rutaActual === elemento.href) return true;
    if (!elemento.children) return false;
    return elemento.children.some((hijo) => rutaActual === hijo.href);
}

export function obtenerMenusAbiertosIniciales(secciones, rutaActual) {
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

export function inferirRolPorRuta(rutaActual) {
    if (!rutaActual) return null;
    if (rutaActual === '/teacher' || rutaActual.startsWith('/teacher/')) return 'teacher';
    if (rutaActual === '/admin' || rutaActual.startsWith('/admin/')) return 'admin';
    return null;
}

function obtenerElementosNavegacion(navegacion) {
    const elementosSecciones = (navegacion.sections || []).flatMap((seccion) => seccion.items || []);
    const elementosPie = navegacion.footerItems || [];
    return [...elementosSecciones, ...elementosPie];
}


export function obtenerMigasDePan(rutaActual, rol) {
    const rolResuelto = rol && navegacionPorRol[rol] ? rol : inferirRolPorRuta(rutaActual);
    if (!rolResuelto) return [];

    const navegacion = navegacionPorRol[rolResuelto];
    if (!navegacion) return [];

    const rutaLimpia = rutaActual && rutaActual.length > 1 ? rutaActual.replace(/\/+$/, '') : rutaActual;
    const migaInicio = {
        label: navegacion.homeLabel || navegacion.roleLabel,
        href: navegacion.homeHref,
    };
    const elementos = obtenerElementosNavegacion(navegacion);

    for (const elemento of elementos) {
        if (!Array.isArray(elemento.children)) continue;

        const hijoExacto = elemento.children.find((hijo) => hijo.href === rutaLimpia);
        if (hijoExacto) {
            return [
                migaInicio,
                { label: elemento.label, href: elemento.href },
                { label: hijoExacto.label },
            ];
        }
    }

     const elementoExacto = elementos.find((elemento) => elemento.href === rutaLimpia);
    if (elementoExacto) {
        if (elementoExacto.href === navegacion.homeHref) {
            return [migaInicio, { label: elementoExacto.label }];
        }
        return [migaInicio, { label: elementoExacto.label }];
    }

    let mejorCoincidencia = null;
    let longitudMejor = 0;

    for (const elemento of elementos) {
        if (Array.isArray(elemento.children)) {
            for (const hijo of elemento.children) {
                if (
                    hijo.href !== navegacion.homeHref &&
                    rutaLimpia?.startsWith(`${hijo.href}/`) &&
                    hijo.href.length > longitudMejor
                ) {
                    longitudMejor = hijo.href.length;
                    mejorCoincidencia = [
                        migaInicio,
                        { label: elemento.label, href: elemento.href },
                        { label: hijo.label, href: hijo.href },
                    ];
                }
            }
        }

        if (
            elemento.href !== navegacion.homeHref &&
            rutaLimpia?.startsWith(`${elemento.href}/`) &&
            elemento.href.length > longitudMejor
        ) {
            longitudMejor = elemento.href.length;
            mejorCoincidencia = [migaInicio, { label: elemento.label, href: elemento.href }];
        }
    }

    if (mejorCoincidencia) return mejorCoincidencia;

    if (rutaLimpia === navegacion.homeHref) {
        return [{ label: migaInicio.label }];
    }

    return [migaInicio];
}
