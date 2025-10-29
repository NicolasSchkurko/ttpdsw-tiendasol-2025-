"use client"; // Necesario por useState y useEffect

import styles from './page.module.css'; // Importamos como CSS Module
import ProductCarousel from "../components/ProductCarousel/ProductCarousel"; // Ruta corregida
import { useEffect, useState } from "react";
// Asumo que tu servicio está en la raíz, ej: /packages/frontend-client/Service/
import getProductsSlowly from "../../Service/ProductosService"; 
import Loading from '../components/Loading/Loading'; // Ruta corregida

export default function HomePage() { 
    const [products, setProductos] = useState([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(true);
    const itemsPerPage = 4;

    const cargarProductos = async () => {
        const productsData = await getProductsSlowly();
        setProductos(productsData);
        setLoading(false);
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    if (loading) {
        return <Loading />;
    }

    //===Logica de paginacion===
    const startIndex = page * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const visibleProducts = products.slice(startIndex, endIndex);

    const handleNext = () => {
        if (endIndex < products.length) {
            setPage(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (page > 0) {
            setPage(prev => prev - 1);
        }
    };

    return (
        <div className={styles.homeContainer}>
            <h2 className={styles.carouselTitle}>¡Nuestras sugerencias especiales!</h2>

            <ProductCarousel productos={visibleProducts} />

            <div className={styles.verMasContainer}>
                {page > 0 && (
                    <button className={`${styles.btnVer} ${styles.izquierda}`} onClick={handlePrev}>
                        ← Anterior
                    </button>
                )}
                {endIndex < products.length && (
                    <button className={`${styles.btnVer} ${styles.derecha}`} onClick={handleNext}>
                        Siguiente →
                    </button>
                )}
            </div>

            <p className={styles.pageIndicator}>
                Página {page + 1} de {Math.ceil(products.length / itemsPerPage)}
            </p>
        </div>
    );
}
