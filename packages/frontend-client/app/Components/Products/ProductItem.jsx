"use client"; // Necesario si usamos hooks o event handlers, aunque <Link> funciona sin él.
              // Lo dejamos por si a futuro se añade un botón de "Agregar al carrito" aquí.

import styles from './ProductItem.module.css';
import Link from 'next/link';
import Image from 'next/image'; // Usamos el componente Image de Next.js

// Ya no importamos useNavigate

const ProductItem = ({ item }) => {
    
    // Ya no necesitamos useNavigate ni handleClick

    return (
        // Envolvemos todo en el Link de Next.js
        // Pasamos 'href' para la navegación y 'legacyBehavior' para que 
        // el <a> invisible de Link envuelva nuestro <div> personalizado.
        <Link href={`/productos/${item.id}`} className={styles['product-container']} legacyBehavior>
            {/* El 'onClick' se va, el 'Link' maneja la navegación */}
            <a className={styles['product-card-link']}> {/* El Link necesita un tag <a> o un componente que lo acepte */}
                <div key={item.id} className={styles['product-card']}>
                    {/* Usamos Next/Image */}
                    <Image 
                        src={item.img} 
                        alt={`Imagen de ${item.name}`} 
                        className={styles['product-image']}
                        width={200} // Debes proveer un tamaño
                        height={200} // Debes proveer un tamaño
                        style={{ objectFit: 'cover' }} // Estilo para object-fit
                    />
                    <div className={styles['product-info']}>
                        <h3 className={styles['product-name']}>{item.name}</h3>
                        <div className={styles['product-details']}>
                            <span className={styles['product-price']}>${item.precio}</span>
                        </div>
                    </div>
                </div>
            </a>
        </Link>
    )
}

export default ProductItem;

