import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from '../../Context/UserContext';
import { useState, useRef, useEffect } from "react";
import { LuSearch } from "react-icons/lu";
import { LuShoppingCart } from "react-icons/lu";
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from "react-bootstrap/Button";
import { getProductsSlowly } from "../../Service/ProductosService"; 

const Header = ({ inputValue, onInputChange, onSearchSubmit, onClearSearch }) => {
    const { usuario, logout } = useUser();
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [categorias, setCategorias] = useState([]);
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

    // Cargar categorías dinámicamente desde el servicio
    useEffect(() => {
        const fetchCategorias = async () => {
            const productos = await getProductsSlowly();
            const cats = new Set();
            productos.forEach((p) => {
                if (p.categoria) cats.add(p.categoria);
            });
            setCategorias(Array.from(cats).sort());
        };
        fetchCategorias();
    }, []);

    const navigate = useNavigate();

    const handleLocalSubmit = (e) => {
        e.preventDefault();
        onSearchSubmit();
        navigate("/productos");
    }

    const toggleMenu = () => {
        setMenuAbierto(prev => !prev);
    };
    console.log("Usuario:", usuario);
    return (
        <header className="header-web">
            <div className="barra-celeste">
                <h1 className="texto-publicitario">¡Compra o el sol te matara!</h1>
            </div>

            <div className="header-content">
                <div className="logo-busqueda-group">
                      <Link to="/" className="nombre-tienda">
                            <img src="/images/tienda sol.png" alt="Tienda Sol" className="logo-tienda" />
                      </Link>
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
                </div>
                {usuario ? (
                    <div className="user-actions">
                        <Link to="/checkout" className="cart-link">
                            <LuShoppingCart size={30} strokeWidth={3} />
                        </Link>
                        <div className="user-menu-container">
                            <div className="user-icon" onClick={toggleMenu}>
                                <img src="/images/jojo.png" alt="Usuario" />
                            </div>
                            {menuAbierto && (
                                <div className="user-dropdown" ref={menuRef}>
                                    <button onClick={() => navigate("/configuracion")}>Configuración</button>
                                    <button onClick={() => navigate("/notificaciones")}>Notificaciones</button>
                                    {usuario?.rol === "vendedor" && (
                                        <button onClick={() => navigate("/mi+tienda")}>Mi tienda</button>
                                    )}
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
            
            <div
              className="d-flex align-items-center gap-0 border-0 rounded position-relative py-1 px-2"
              style={{
                backgroundColor: '#AF672C',
                display: 'flex',
              }}
            >
                <div style={{ display: 'flex', gap: '10px' }}>
                    <Button
                        as={Link}
                        to="/productos"
                        variant="light"
                        style={{
                            transform: 'scaleY(.9)', 
                            letterSpacing: '1px',
                            backgroundColor:'#AF672C',
                            fontFamily: "Bagel Fat One",
                            color: 'white',
                            border: 'none'
                        }}
                    >
                        Todo
                    </Button>

                    <Button
                        as={Link}
                        to="/productos/ofertas"
                        variant="light"
                        style={{
                            transform: 'scaleY(.9)', 
                            letterSpacing: '1px',
                            backgroundColor:'#AF672C',
                            fontFamily: "Bagel Fat One",
                            color: 'white',
                            border: 'none'
                        }} 
                    >
                        Ofertas
                    </Button>

                    <Button
                        as={Link}
                        to="/productos/nuevo"
                        variant="light"
                        style={{
                            transform: 'scaleY(.9)', 
                            letterSpacing: '1px',
                            backgroundColor:'#AF672C',
                            fontFamily: "Bagel Fat One",
                            color: 'white',
                            border: 'none'
                        }}
                    >
                        Nuevo
                    </Button>

                    <NavDropdown
                        title={<span style={{ color: 'white', fontWeight: '600' }}>Categorías</span>}
                        id="categorias-dropdown"
                        menuVariant="light"
                        style={{
                            transform: 'scaleY(.9)', 
                            letterSpacing: '1px',
                            backgroundColor:'#AF672C',
                            fontFamily: "Bagel Fat One",
                            color: 'white',
                            border: 'none'
                        }} 
                    >
                        {categorias.length > 0 ? (
                            categorias.map((cat, index) => (
                                <NavDropdown.Item 
                                    key={index} 
                                    as={Link} 
                                    to={`/productos?categoria=${encodeURIComponent(cat)}`}
                                >
                                    {cat}
                                </NavDropdown.Item>
                            ))
                        ) : (
                            <NavDropdown.Item disabled>Cargando...</NavDropdown.Item>
                        )}
                    </NavDropdown>
                </div>
                
                <div style={{ marginLeft: 'auto' }}>
                    <Button
                        as={Link}
                        to="/mis-productos"
                        variant="light"
                        style={{
                            transform: 'scaleY(.9)',
                            letterSpacing: '1px',
                            backgroundColor: '#AF672C',
                            fontFamily: "Bagel Fat One",
                            color: 'white',
                            border: 'none'
                        }}
                    >
                        Mis productos
                    </Button>
                </div>
            <div className="opciones-cabecera">
                <Link to="/productos" className="boton">
                    Productos
                </Link>
                <Link to="/productos/ofertas" className="boton">
                    Ofertas
                </Link>
                <Link to="/productos/nuevo" className="boton">
                    Nuevo
                </Link>
                <NavDropdown
                    title={<span style={{ color: 'black', fontWeight: '600' }}>Categorías</span>}
                    id="categorias-dropdown"
                    className="boton"
                >
                    <NavDropdown.Item as={Link} to="/productos/categoria/1">
                        Opción 1
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/productos/categoria/2">
                        Opción 2
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/productos/categoria/3">
                        Opción 3
                    </NavDropdown.Item>
                </NavDropdown>
            </div>

        </header>
    );
};

export default Header;