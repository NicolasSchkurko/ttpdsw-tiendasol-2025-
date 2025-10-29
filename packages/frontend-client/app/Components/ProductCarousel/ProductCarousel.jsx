// 1. Importar los estilos como un módulo 'styles'
import styles from './ProductCarousel.module.css'
import ProductItem from "../Products/ProductItem" // Esta ruta puede necesitar ajuste


export default function ProductCarousel({productos}) {
    return(
        // 2. Usar las clases a través del objeto 'styles'
        <div className={styles['carousel-container']}>
            <div className={styles['carousel-wrapper']}>
                <div className={styles['carousel-viewport']}>
                    {productos.map((producto) => (<ProductItem  item={producto} key={producto.id}/>))}
                </div>
            </div>
        </div>
    )

}
