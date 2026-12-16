'use client';

import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import estilos from './LoginScreen.module.css';
import {LucideMail, Search} from "lucide-react";

function simularInicioSesion() {
    return new Promise((resolver) => setTimeout(resolver, 1200));
}

export default function LoginScreen() {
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

                    <form className={estilos.formulario}>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            label="Correo electrónico"
                            placeholder="nombre@institucion.edu"
                            autoComplete="email"
                            required
                            fullWidth
                            startIcon={<LucideMail />}

                        />
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            label="Contraseña"
                            placeholder="Ingresa tu contraseña"
                            autoComplete="current-password"
                            required
                            fullWidth
                        />

                        <label className={estilos.recordarme} htmlFor="remember">
                            <input id="remember" name="remember" type="checkbox" />
                            <span>Recordarme</span>
                        </label>

                        <Button
                            type="button"
                            color="primary"
                            variant="solid"
                            size="large"
                            radius="medium"
                            fullWidth
                            onClick={simularInicioSesion}

                        >
                            Iniciar sesión
                        </Button>
                    </form>

                    <p className={estilos.textoPie}>
                        Un espacio para acompañar cada paso del aprendizaje.
                    </p>
                </div>
            </section>
        </main>
    );
}
