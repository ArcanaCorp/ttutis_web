// Cliente HTTP del frontend. Las credenciales se envían al servidor para que
// detecte el identificador, verifique el rol y gestione la sesión con cookies.
export function login(identifier, password) {
  return request('/api/auth/login', { identifier, password });
}

export function changeMembership(membershipId) {
  return request('/api/auth/membership', { membershipId });
}

export function logout() {
  return request('/api/auth/logout');
}

async function request(path, body) {
  try {
    const response = await fetch(path, {
      method: 'POST',
      credentials: 'same-origin',
      ...(body === undefined ? {} : {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error?.message || 'No se pudo completar la operación.');
    return result;
  } catch (error) {
    if (error instanceof TypeError) throw new Error('No se pudo conectar. Inténtalo nuevamente.');
    throw error;
  }
}
