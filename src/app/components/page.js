import PageHeader from '@/components/layout/PageHeader';
import GaleriaComponentes from './GaleriaComponentes';
import estilos from './page.module.css';

export default function ComponentesPage() {
    return (
        <main className={estilos.paginaComponentes}>
            <PageHeader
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
