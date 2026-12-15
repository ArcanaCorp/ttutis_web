import localFont from 'next/font/local';
import '../styles/variables.css';
import '../styles/reset.css';
import '../styles/components.css';
import './globals.css';

const outfit = localFont({
  src: '../../public/fonts/Outfit-Variable.ttf',
  weight: '100 900',
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: 'TTUTIS',
  description: 'Plataforma de gestión académica para instituciones educativas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
