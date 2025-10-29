import "./Header.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from '../../Context/UserContext';

// 1. RECIBIMOS LAS NUEVAS PROPS
const Header = ({ username, inputValue, onInputChange, onSearchSubmit, onClearSearch}) => {
    const { usuario } = useUser();

    const navigate = useNavigate();
    const location = useLocation();

    const handleLocalSubmit = (e) => {
        e.preventDefault(); 
        onSearchSubmit(); 

        if (location.pathname !== "/") {
            navigate("/");
        }
    }

    return (
        <header className="header-web">
            {/* Fila superior: logo | botones | carrito */}
            <div className="header-top">
                <Link to="/" className="logo-link" onClick={onClearSearch}>
                    <img src="/images/sol.png" alt="Logo Tienda Sol" className="checkout-icon" />
                </Link>

                {!usuario && (
                    <div className="login-group">
                        <Link to="/login/register">
                            <button className="login-link">Registrarse</button>
                        </Link>
                        <Link to="/login">
                            <button className="login-link">Iniciar Sesión</button>
                        </Link>
                    </div>
                )}

                <Link to="/checkout" className="cart-link">
                    <img src="/images/carrito.png" alt="Carrito" className="checkout-icon" />
                </Link>
            </div>

            {/* Fila inferior: SearchBar */}
            <div className="header-search-group">
                <SearchBar
                    placeHolder="Buscar productos..."
                    value={inputValue || ''}
                    onChange={onInputChange}
                    onSubmit={handleLocalSubmit}
                />
                <button
                    className="search-button"
                    onClick={handleLocalSubmit}
                >
                    Buscar
                </button>
            </div>
        </header>
    );
};

export default Header;