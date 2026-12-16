// Layout para la sección administrativa de la aplicación. 
// Se asegura de que el usuario tenga rol de ADMIN antes de renderizar los hijos.
import DashboardSession from '@/features/components/dashboard-session';
import { Suspense } from 'react';

export default function AdminLayout({ children }) {
 return (
    <Suspense fallback={<p>Verificando tu acceso…</p>}>
      <DashboardSession role="ADMIN">{children}</DashboardSession>
    </Suspense>
 );
}

