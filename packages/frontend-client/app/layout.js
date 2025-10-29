// En: packages/frontend-client/app/layout.js
import './globals.css';
import styles from './layout.module.css'; // Importamos los estilos del layout
import { Providers } from './providers';

// Asumo que estos componentes ya están corregidos y en app/components/
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

export const metadata = {
  title: 'React App',
  description: 'Web site created using create-react-app',
  manifest: '/manifest.json',
  themeColor: '#000000',
  icons: {
    icon: '/favicon.ico',
    apple: '/logo192.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        {/* Next.js agrega charset y viewport automáticamente */}
      </head>
      <body>
        <Providers>
          {/* Esta es la estructura de tu viejo WelcomePage.jsx */}
          <Header />
          
          {/* Usamos <main> para el contenido principal 
            y le aplicamos la clase 'espaciado' 
            {children} es el nuevo <Outlet />
          */}
          <main className={styles.espaciado}>
            {children}
          </main>
          
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

