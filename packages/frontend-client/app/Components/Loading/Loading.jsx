// 1. Importar los estilos como un módulo 'styles'
import styles from './Loading.module.css'

export default function Loading(){
    return (
        // 2. Usar las clases a través del objeto 'styles'
        <div className={styles['loading-screen']}>
            <div className={styles['loading-spinner']}></div>
                <p>Cargando productos...</p>
        </div>
    )
}
