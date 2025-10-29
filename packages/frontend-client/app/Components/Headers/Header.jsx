"use client"; // Es un Client Component porque tiene enlaces interactivos

// 1. Importar Link de 'next/link' (no de 'react-router-dom')
import Link from 'next/link';
// 2. (Recomendado) Importar Image de 'next/image'
import Image from 'next/image';
// 3. Importar estilos como CSS Module
import styles from './Header.module.css';

const Header = () => {
    return (
        // 4. Usar las clases desde el objeto 'styles'
        <header className={styles['header-web']}>
            <Link href="/productos" className={styles['logo-link']}>
                {/* 5. Usar el componente Image de Next.js */}
                <Image 
                    src="/images/Tienda.png" // Debe estar en /public/images/Tienda.png
                    alt="logo"
                    className={styles.logo}
                    width={50} // Image requiere width y height
                    height={50}
                />
            </Link>

            <h1>¡Bienvenido a Tienda Sol!</h1>

            <Link href="/checkout" className={styles['cart-link']}>
                <Image
                    src="/images/carrito.png" // Debe estar en /public/images/carrito.png
                    alt="carrito" 
                    className={styles.cart}
                    width={50}
                    height={50}
                />
            </Link>
        </header>
    )
}

export default Header;
