'use client';

import { usePathname } from 'next/navigation';
import estilos from './PageTransition.module.css';

export default function PageTransition({ children }) {
    const rutaActual = usePathname();

    return (
        <div key={rutaActual} className={estilos.pagina}>
            {children}
        </div>
    );
}
