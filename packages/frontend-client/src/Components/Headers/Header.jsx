import "./Header.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar"; // Ajusta la ruta

// 1. RECIBIMOS LAS NUEVAS PROPS
const Header = ({ username, inputValue, onInputChange, onSearchSubmit }) => {
    
    const navigate = useNavigate();
    const location = useLocation();

    // 2. ESTA FUNCIÓN AHORA MANEJA EL "ENTER"
    const handleLocalSubmit = (e) => {
        // 3. ¡ESTA ES LA LÍNEA CLAVE QUE FALTA!
        //    Previene que la página se recargue.
        e.preventDefault(); 

        // 4. Llama a la función de App.jsx para fijar el filtro
        onSearchSubmit(); 

        // 5. Si no estamos en /productos, navegamos allí
        if (location.pathname !== "/productos") {
            navigate("/productos");
        }
    }

    return (
        <header className="header-web">
            <Link to="/productos" className="logo-link">
                {/* ... (logo) ... */}
            </Link>

            <div className="header-search-container">
                {/* 6. CONECTAMOS LAS NUEVAS PROPS AL SEARCHBAR */}
                <SearchBar
                    placeHolder="Buscar productos..."
                    value={inputValue || ''}
                    onChange={onInputChange} // 'onChange' actualiza el input
                    onSubmit={handleLocalSubmit} // 'onSubmit' ejecuta la búsqueda
                />
            </div>

            <Link to="/checkout" className="cart-link">
                {/* ... (carrito) ... */}
            </Link>
        </header>
    );
};

export default Header;