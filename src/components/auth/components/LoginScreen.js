//diseño de la pantalla de inicio de sesión. Se encarga de mostrar el formulario y manejar la interacción con el usuario.
// Maneja la lógica de inicio de sesión y cambio de membresía, mostrando errores y estados de carga.
'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import LogoutButton from '@/features/components/logout-button';
import { login, changeMembership } from '@/features/auth/authservice';
import estilos from './LoginScreen.module.css';

export default function LoginScreen() {
    const [memberships, setMemberships] = useState([]);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');

    async function submit(event) {
        event.preventDefault();
        if (pending) return;
        const form = new FormData(event.currentTarget);
        setPending(true);
        setError('');
        try {
            const result = memberships.length
                ? await changeMembership(form.get('membershipId'))
                : await login(form.get('identifier'), form.get('password'));
            if (result.needsMembership) {
                setMemberships(result.memberships);
                setPending(false);
                return;
            }
            if (!['/admin', '/teacher'].includes(result.nextPath)) {
                throw new Error('No se encontró una pantalla para tu acceso.');
            }
        
            window.location.replace(result.nextPath);
        } catch (failure) {
            setError(failure.message);
            setPending(false);
        }
    }

    return (
        <main className={estilos.pagina}>
            <section className={estilos.tarjetaInicioSesion} aria-label="Inicio de sesión de TTUTIS">
                <div className={estilos.ilustracion}>
                    <h1 className={estilos.tituloIlustracion}>
                        Aprender hoy.
                        <br />
                        Transformar el mañana.
                    </h1>
                </div>

                <div className={estilos.panelFormulario}>
                    <div className={estilos.marca} aria-label="TTUTIS">
                        <span className={estilos.nombreMarca}>TTUTIS</span>
                    </div>

                    <div className={estilos.encabezado}>
                        <h2>Te damos la bienvenida</h2>
                        <p>Inicia sesión para continuar con tu institución.</p>
                    </div>

                    <form onSubmit={submit} className={estilos.formulario} aria-busy={pending}>
                        {memberships.length ? (
                            <>
                                <label htmlFor="membershipId">Selecciona tu institución</label>
                                <select id="membershipId" name="membershipId" defaultValue="" required
                                    disabled={pending} className={estilos.selectorInstitucion}>
                                    <option value="" disabled>Elige una institución</option>
                                    {memberships.map((membership) => (
                                        <option key={membership.id} value={membership.id}>
                                            {membership.institution.name}
                                        </option>
                                    ))}
                                </select>
                            </>
                        ) : (
                            <>
                                <Input id="identifier" name="identifier" type="text" label="Correo o código"
                                    placeholder="nombre@institucion.edu o K48201937" autoComplete="username"
                                    autoCapitalize="none" autoCorrect="off" spellCheck={false}
                                    maxLength={254} required disabled={pending} />
                                <Input id="password" name="password" type="password" label="Contraseña"
                                    placeholder="Ingresa tu contraseña" autoComplete="current-password"
                                    maxLength={1024} required disabled={pending} />
                            </>
                        )}
                        {error && <p role="alert" className={estilos.error}>{error}</p>}
                        <Button type="submit" color="primary" size="large" radius="medium" fullWidth loading={pending}>
                            {pending ? 'Ingresando…' : memberships.length ? 'Continuar' : 'Iniciar sesión'}
                        </Button>
                        {memberships.length > 0 && <LogoutButton />}
                    </form>

                    <p className={estilos.textoPie}>
                        Un espacio para acompañar cada paso del aprendizaje.
                    </p>
                </div>
            </section>
        </main>
    );
}
