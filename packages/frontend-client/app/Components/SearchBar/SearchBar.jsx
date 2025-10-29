import styles from './SearchBar.module.css';

export default function SearchBar({ placeHolder, onSearchChange }) {
    
    // Manejador para el cambio en el input
    const handleChange = (e) => {
        // Si se pasa una función onSearchChange, la llamamos
        if (onSearchChange) {
            onSearchChange(e.target.value);
        }
    };

    // Manejador para evitar que el form recargue la página
    const handleSubmit = (e) => {
        e.preventDefault();
        // Aquí se podría ejecutar una búsqueda si se presiona Enter
    };

    return (
        <form className={styles['search-bar']} onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder={placeHolder} 
                className={styles['search-input']}
                onChange={handleChange} // Añadimos el manejador de cambios
            />
            {/* Opcional: Se podría añadir un botón de búsqueda aquí */}
            {/* <button type="submit" className={styles['search-button']}>🔍</button> */}
        </form>
    );
}
