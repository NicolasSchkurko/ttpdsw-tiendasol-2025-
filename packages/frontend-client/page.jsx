"use client"; // Necesario por useRouter y useUser

import styles from './page.module.css'; // Importamos como CSS Module
import { useRouter } from 'next/navigation'; // Hook de Next.js
import { useUser } from './context/UserContext'; // Ruta corregida
import Image from 'next/image'; // Importamos Image de Next.js

export default function WelcomePage() {
    const router = useRouter();
    const { login } = useUser(); // return del contexto

    const handleClickLogin = () => {
        router.push('/login'); // Navega a la página de login
    };

    const handleClickProd = () => {
        login({ nombre: 'Invitado', rol: 'guest' });
        router.push('/home'); // Navega a la home (o /productos)
    };

    return (
        <div className={styles['login-page-container']}>
            <div className={styles['login-page-card']}>
                <h2 className={styles['login-welcome']}>Bienvenido a Tienda Sol</h2>
                <Image 
                    src='/images/Tienda.png' 
                    alt='Tienda' 
                    className={styles['login-image']}
                    width={170} // Ancho en píxeles (aprox 4.5cm)
                    height={170} // Alto en píxeles
                    priority // Cargar esta imagen primero
                />
                <div className={styles['login-buttons']}>
                    <button className={`${styles['login-button']} ${styles.primary}`} onClick={handleClickLogin}>
                        Iniciar Sesión
                    </button>
                    <button className={`${styles['login-button']} ${styles.secundary}`} onClick={handleClickProd}>
                        Iniciar como Invitado
                    </button>
                </div>
            </div>
        </div>
    );
}
