// Las guardas del módulo auth se reutilizan desde las páginas admin y teacher.
import "server-only";
import { notFound, redirect } from "next/navigation";
import { AuthError } from "@/features/components/helpers/login/access.helper";
import { requireAccess } from "@/features/services/session.services";

// Adapta los errores del backend a la navegación sin construir una interfaz.
// Las futuras consultas y mutaciones deben llamar requireAccess por sí mismas:
// un layout no sustituye la autorización de cada operación.
export async function requirePageRole(role) {
  try {
    return await requireAccess({ roles: [role] });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;
    if (error.status === 401) redirect("/login");
    if (error.status === 409) redirect("/api/auth/session");
    if (error.status === 403) notFound();
    throw error;
  }
}
