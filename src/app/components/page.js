import AppHeader from '@/components/layout/AppHeader';
import GaleriaComponentes from './GaleriaComponentes';
import estilos from './page.module.css';

export default function ComponentesPage() {
    return (
        <main className={estilos.paginaComponentes}>
            <AppHeader
                title="Componentes de interfaz"
                breadcrumbs={[
                    { label: 'Sistema de diseño' },
                    { label: 'Componentes' },
                ]}
            />
            <GaleriaComponentes />
        </main>
    );
}
