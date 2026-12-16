import DashboardLayout from '@/components/layout/DashboardLayout';
import LogoutButton from '@/features/components/logout-button';
import { requirePageRole } from '@/features/auth/guards';

// Conecta el diseño compartido con el perfil y la institución verificados.
// Cada página también autoriza sus propias operaciones y lecturas de datos.
export default async function DashboardSession({ children, role }) {
    const session = await requirePageRole(role);
    const name = [session.profile.first_name, session.profile.last_name].filter(Boolean).join(' ') || 'Usuario';
    const avatar = session.profile.avatar_path;
    const user = {
        name,
        institutionName: session.activeMembership.institution.name,
        avatarSrc: typeof avatar === 'string' && /^(https?:\/\/|\/)/.test(avatar) ? avatar : undefined,
    };
    return (
        <DashboardLayout role={role.toLowerCase()} user={user} actions={<LogoutButton />}>
            {children}
        </DashboardLayout>
    );
}
