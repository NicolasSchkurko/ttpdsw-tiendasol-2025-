import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from "../../Context/UserContext";
import { useState, useRef, useEffect } from "react";
import { LuSearch } from "react-icons/lu";
import { LuShoppingCart } from "react-icons/lu";
import NavDropdown from "react-bootstrap/NavDropdown";
import { getCategorias } from "../../Service/ProductosService";
import { useCarrito } from "../../Context/CarritoContext";

const Header = ({
  inputValue,
  onInputChange,
  onSearchSubmit,
  onClearSearch,
}) => {
  const { usuario, logout } = useUser();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [categorias, setCategorias] = useState([]);
  const menuRef = useRef();
  const navigate = useNavigate();

  const { limpiarCarrito } = useCarrito();

  // Cerrar menú al hacer clic fuera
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

  // Cargar categorías
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const listaCategorias = await getCategorias();
        setCategorias(listaCategorias.sort());
      } catch (error) {
        console.error("Error al cargar categorías en Header:", error);
      }
    };
    fetchCategorias();
  }, []);

  // --- LÓGICA MODIFICADA AQUÍ ---
  const handleLocalSubmit = (e) => {
    e.preventDefault();
    
    // 1. Capturamos el valor actual antes de borrarlo
    const terminoBusqueda = inputValue ? inputValue.trim() : "";

    // 2. Si hay texto, navegamos pasando el parámetro 'search' en la URL
    if (terminoBusqueda) {
      navigate(`/productos?search=${encodeURIComponent(terminoBusqueda)}`);
    } else {
      // Si estaba vacío y le dieron buscar, llevamos a productos sin filtros
      navigate("/productos");
    }

    // 3. Ahora sí limpiamos la barra visualmente para que quede vacía
    if (onClearSearch) {
      onClearSearch();
    }
  };
  // ------------------------------

  const toggleMenu = () => {
    setMenuAbierto((prev) => !prev);
  };

  const limpiarBusquedaYNavegar = (ruta) => {
    if (onClearSearch) {
      onClearSearch();
    }
    navigate(ruta);
  };

  return (
    <header className="header-web">
      <div className="barra-celeste">
        <h1 className="texto-publicitario">¡Todo lo que quieras en un solo lugar!</h1>
      </div>

      <div className="header-content">
        <div className="logo-busqueda-group">
          <Link to="/" className="nombre-tienda">
            <img
              src="/images/logo/tienda sol.png"
              alt="Tienda Sol"
              className="logo-tienda"
            />
          </Link>
          <div className="header-search-group">
            <SearchBar
              placeHolder="Buscar productos..."
              value={inputValue || ""}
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
                <img src="/images/icons/DefaultUserIcon.png" alt="Usuario" />
              </div>
              {menuAbierto && (
                <div className="user-dropdown" ref={menuRef}>
                  <button onClick={() => navigate("/configuracion")}>
                    Configuración
                  </button>
                  <button onClick={() => navigate("/notificaciones")}>
                    Notificaciones
                  </button>
                  {usuario?.rol === "vendedor" && (
                    <button onClick={() => navigate("/mi+tienda")}>
                      Mi tienda
                    </button>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      limpiarCarrito();
                      setMenuAbierto(false);
                      navigate("/");
                    }}
                  >
                    Cerrar sesión
                  </button>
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

      <div className="opciones-cabecera">
        <button className="boton" onClick={() => limpiarBusquedaYNavegar("/productos")}>
          Todo
        </button>

        <NavDropdown
          title={<span className="span">Categorías</span>}
          id="categorias-dropdown"
          className="boton"
        >
          {categorias.length > 0 ? (
            categorias.map((cat, index) => (
              <NavDropdown.Item
                key={index}
                as={Link}
                onClick={() => limpiarBusquedaYNavegar(`/productos?categoria=${encodeURIComponent(cat)}`)}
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
    </header>
  );
};

export default Header;