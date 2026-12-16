'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { logout } from '@/features/auth/authservice';

// Componente compartido por ambos paneles y la selección de institución.
export default function LogoutButton({ variant = 'light', size = 'small' }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function submit() {
    if (pending) return;
    setPending(true);
    setError('');
    try {
      await logout();
      window.location.replace('/login');
    } catch (failure) {
      setError(failure.message);
      setPending(false);
    }
  }

  return (
    <div>
      <Button type="button" onClick={submit} loading={pending} variant={variant} size={size}>
        {pending ? 'Cerrando sesión…' : 'Cerrar sesión'}
      </Button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
