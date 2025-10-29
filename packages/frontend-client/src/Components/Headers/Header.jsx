import "./Header.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from '../../Context/UserContext';

// 1. RECIBIMOS LAS NUEVAS PROPS
const Header = ({ username, inputValue, onInputChange, onSearchSubmit }) => {
    const { usuario } = useUser();

    const navigate = useNavigate();
    const location = useLocation();

    const handleLocalSubmit = (e) => {
        e.preventDefault(); 
        onSearchSubmit(); 

        if (location.pathname !== "/productos") {
            navigate("/productos");
        }
    }

    return (
        <header className="header-web">
            <Link to="/productos" className="logo-link">
                <img src="/images/sol.png" alt="Carrito" className="checkout-icon" />
            </Link>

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

            <Link to="/checkout" className="cart-link">
                <img src="/images/carrito.png" alt="Carrito" className="checkout-icon" />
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
        </header>
    );
};

export default Header;