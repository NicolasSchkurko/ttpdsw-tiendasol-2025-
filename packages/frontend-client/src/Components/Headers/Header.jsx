import "./Header.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from '../../Context/UserContext';
import { useState, useRef, useEffect } from "react";
import { LuSearch } from "react-icons/lu";
import { LuShoppingCart } from "react-icons/lu";

// 1. RECIBIMOS LAS NUEVAS PROPS
const Header = ({ inputValue, onInputChange, onSearchSubmit, onClearSearch }) => {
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
        navigate("/productos");
    }

    const toggleMenu = () => {
        setMenuAbierto(prev => !prev);
    };

    const [dropdownAbierto, setDropdownAbierto] = useState(false);
    const toggleDropdown = () => setDropdownAbierto(prev => !prev);


    return (
        <header className="header-web">
            <div className="barra-celeste">
                <h1 className="texto-publicitario">¡Compra o el sol te matara!</h1>
            </div>

            <div className="header-content">
                <Link to="/" className="nombre-tienda">Tienda Sol</Link>

                <div className="header-search-group">
                    <SearchBar
                        placeHolder="Buscar productos..."
                        value={inputValue || ''}
                        onChange={onInputChange}
                        onSubmit={handleLocalSubmit}
                    />
                    <button className="search-button" onClick={handleLocalSubmit}>
                        <LuSearch size={28} strokeWidth={3} />
                    </button>
                </div>

                {usuario ? (
                    <div className="user-actions">
                        <Link to="/checkout" className="cart-link">
                            <LuShoppingCart size={30} strokeWidth={3}/>
                        </Link>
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
                                        navigate("/");
                                    }}>Cerrar sesión</button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="login-group">
                        <Link to="/login/register">
                            <button className="login-link2">Registrarse</button>
                        </Link>
                        <Link to="/login">
                            <button className="login-link">Iniciar Sesión</button>
                        </Link>
                    </div>
                )}
            </div>
            <div className="acciones-generales">
                    <Link to="/productos">
                        <button className="productos-button">Todo</button>
                    </Link>
                    <Link to="/productos/ofertas">
                        <button className="productos-button">Ofertas</button>
                    </Link>
                    <Link to="/productos/nuevo">
                        <button className="productos-button">Nuevo</button>
                    </Link>
                    <div className="dropdown">
                        <button className="productos-button" onClick={toggleDropdown}>Categorias</button>
                        {dropdownAbierto && (
                            <ul className="dropdown-list">
                                <li>Opción 1</li>
                                <li>Opción 2</li>
                                <li>Opción 3</li>
                            </ul>
                        )}
                    </div>
                </div>
        </header>

    );
};

export default Header;