import "./Header.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from '../../Context/UserContext';
import { useState, useRef, useEffect } from "react";

// 1. RECIBIMOS LAS NUEVAS PROPS
const Header = ({inputValue, onInputChange, onSearchSubmit, onClearSearch}) => {
    const { usuario, logout } = useUser();
    const [menuAbierto, setMenuAbierto] = useState(false);
    const menuRef = useRef();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuAbierto(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuAbierto]);

    const navigate = useNavigate();
    const location = useLocation();

    const handleLocalSubmit = (e) => {
        e.preventDefault(); 
        onSearchSubmit(); 

        if (location.pathname !== "/") {
            navigate("/");
        }
    }

    const toggleMenu = () => {
        setMenuAbierto(prev => !prev);
    };

    return (
        <header className="header-web">
            {/* 1. Logo */}
            <Link to="/" className="logo-link" onClick={onClearSearch}>
                <img src="/images/sol.png" alt="Logo Tienda Sol" className="checkout-icon" />
            </Link>

            <div className="user-actions">
                {/* 3. Carrito */}
                <Link to="/checkout" className="cart-link">
                    <img src="/images/carrito.png" alt="Carrito" className="checkout-icon" />
                </Link>
                {/*User Icon*/}
                {usuario && (
                    <div className="user-menu-container">
                        <div className="user-icon" onClick={toggleMenu}>
                            <img src="/images/jojo.png" alt="Usuario" />
                        </div>
                        {menuAbierto && (
                            <div className="user-dropdown" ref={menuRef}>
                                <button onClick={() => navigate("/configuracion")}>Configuración</button>
                                <button onClick={() => { 
                                    logout(); 
                                    setMenuAbierto(false); 
                                    navigate("/"); }}>Cerrar sesión</button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* 2. Botones de Login */}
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
            
            {/* 4. Búsqueda */}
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