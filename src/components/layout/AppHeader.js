import {Bell, LucideMail, Search} from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { usuarioPruebaAdmin } from '@/lib/demo/header-data';
import estilos from './AppHeader.module.css';
import Button from "@/components/ui/Button";

export default function AppHeader({ user = usuarioPruebaAdmin }) {
    return (
        <header className={estilos.encabezadoAplicacion} aria-label="Accesos del usuario">
            <Button variant="icon" color="default" radius="full" size="large" aria-label="Agregar">
                <Bell />
            </Button>
            <Avatar
                className={estilos.avatarUsuario}
                name={user.name}
                src={user.avatarSrc}
                size="medium"
            />

        </header>
    );
}
