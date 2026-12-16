//esto para que rederija cunado se quiere corromper un endpoint de la api y no se tenga sesion activa.
//por el cual envia a la pagina de login, y si se tiene sesion activa, envia a la pagina que corresponde segun el rol del usuario.

import { getSessionView } from "@/features/services/session.services";
import { AuthError } from "@/features/components/helpers/login/access.helper";
import { authResponse } from "@/features/components/helpers/login/http.helper";
import { unstable_rethrow } from "next/navigation";


export async function GET(request) {
  let destination;
  let session;
  try {
    session = await getSessionView();
    destination = session.nextPath;
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof AuthError && error.status === 401) destination = "/login";
    else return authResponse(request, async () => { throw error; });
  }
  if (!destination) return authResponse(request, async () => session);
  return new Response(null, { status: 303, headers: {
    Location: destination, "Cache-Control": "private, no-store", Vary: "Cookie",
  } });
}
