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

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    const terminoBusqueda = inputValue ? inputValue.trim() : "";

    if (terminoBusqueda) {
      navigate(`/productos?search=${encodeURIComponent(terminoBusqueda)}`);
    } else {
      navigate("/productos");
    }

    if (onClearSearch) {
      onClearSearch();
    }
  };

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
        <h1 className="texto-publicitario">
          ¡Todo lo que quieras en un solo lugar!
        </h1>
      </div>

      <div className="header-content">
        <div className="logo-busqueda-group">
          {/* LOGO */}
          <Link
            to="/"
            className="nombre-tienda"
            aria-label="Ir al inicio de la tienda"
          >
            <img
              src="/images/logo/tienda sol.png"
              alt="Logo Tienda Sol"
              className="logo-tienda"
            />
          </Link>

          {/* BUSCADOR */}
          <div
            className="header-search-group"
            role="search"
            aria-label="Buscador de productos"
          >
            <SearchBar
              placeHolder="Buscar productos..."
              value={inputValue || ""}
              onChange={onInputChange}
              onSubmit={handleLocalSubmit}
              aria-label="Buscar productos"
            />
            <button
              className="search-button"
              onClick={handleLocalSubmit}
              aria-label="Ejecutar búsqueda"
            >
              <LuSearch size={28} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* --- SECCIÓN DERECHA (Carrito + Usuario/Login) --- */}
        <div className="user-actions" aria-label="Acciones de usuario">
          
          {/* 1. EL CARRITO AHORA ESTÁ FUERA DEL CONDICIONAL (Siempre visible) */}
          <Link
            to="/checkout"
            className="cart-link"
            aria-label="Abrir carrito"
          >
            <LuShoppingCart size={30} strokeWidth={3} />
          </Link>

          {/* 2. CONDICIONAL: ¿Usuario Logueado o Botones de Login? */}
          {usuario ? (
            // === ESTADO: LOGUEADO ===
            <div className="user-menu-container" ref={menuRef}>
              <button
                className="user-icon"
                onClick={toggleMenu}
                aria-haspopup="menu"
                aria-expanded={menuAbierto}
                aria-label="Abrir menú de usuario"
              >
                <img src="/images/Icons/DefaultUserIcon.png" alt="Usuario" />
              </button>

              {menuAbierto && (
                <div
                  className="user-dropdown"
                  role="menu"
                  aria-label="Opciones del usuario"
                >
                  <button role="menuitem" onClick={() => navigate("/configuracion")}>
                    Configuración
                  </button>
                  <button role="menuitem" onClick={() => navigate("/notificaciones")}>
                    Notificaciones
                  </button>
                  {usuario?.rol === "vendedor" && (
                    <button role="menuitem" onClick={() => navigate("/mi+tienda")}>
                      Mi tienda
                    </button>
                  )}
                  <button
                    role="menuitem"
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
          ) : (
            // === ESTADO: NO LOGUEADO ===
            <div className="login-group" aria-label="Opciones de ingreso">
              <Link to="/login/register">
                <button className="login-link2" aria-label="Registrarse">
                  Registrarse
                </button>
              </Link>
              <Link to="/login">
                <button className="login-link" aria-label="Iniciar sesión">
                  Iniciar Sesión
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* OPCIONES PRINCIPALES */}
      <nav className="opciones-cabecera" role="navigation" aria-label="Opciones principales">
        <button
          className="boton"
          aria-label="Ver todos los productos"
          onClick={() => limpiarBusquedaYNavegar("/productos")}
        >
          Todo
        </button>

        {/* DROPDOWN DE CATEGORÍAS */}
        <NavDropdown
          title={<span className="span">Categorías</span>}
          id="categorias-dropdown"
          className="boton"
          aria-label="Menú de categorías"
        >
          {categorias.length > 0 ? (
            categorias.map((cat, index) => (
              <NavDropdown.Item
                key={index}
                as={Link}
                to={`/productos?categoria=${encodeURIComponent(cat)}`}
                onClick={() =>
                  limpiarBusquedaYNavegar(
                    `/productos?categoria=${encodeURIComponent(cat)}`
                  )
                }
                aria-label={`Filtrar por categoría ${cat}`}
              >
                {cat}
              </NavDropdown.Item>
            ))
          ) : (
            <NavDropdown.Item disabled>Cargando...</NavDropdown.Item>
          )}
        </NavDropdown>
      </nav>
    </header>
  );
};

export default Header;