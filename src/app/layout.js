
//  permite verificar cookies en tiempo de petición con cacheComponents habilitado.
import { Suspense } from "react";
import './globals.css';

export default function RootLayout({ children }) {
  return <html lang="es"><body><Suspense fallback={null}>{children}</Suspense></body></html>;
}
