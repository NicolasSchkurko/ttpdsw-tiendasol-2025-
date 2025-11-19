import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useUser } from "../../Context/UserContext";
import { useState, useRef, useEffect } from "react";
import { LuSearch } from "react-icons/lu";
import { LuShoppingCart } from "react-icons/lu";
import NavDropdown from "react-bootstrap/NavDropdown";
import Button from "react-bootstrap/Button";
import { getProductsSlowly } from "../../Service/ProductosService"; // Importamos el servicio

const Header = ({
  inputValue,
  onInputChange,
  onSearchSubmit,
  onClearSearch,
}) => {
  const { usuario, logout } = useUser();
  const [menuAbierto, setMenuAbierto] = useState(false);
  
  // --- NUEVO: Estado para categorías dinámicas ---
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

  // --- NUEVO: Cargar categorías desde el Backend ---
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        // 1. Pedimos todos los productos
        const productos = await getProductsSlowly();
        
        // 2. Extraemos categorías únicas usando un Set
        const cats = new Set();
        productos.forEach((p) => {
            // Soportamos tanto array de categorías como string simple
            if (Array.isArray(p.categorias)) {
                p.categorias.forEach(c => cats.add(c));
            } else if (p.categoria) {
                cats.add(p.categoria);
            }
        });
        
        // 3. Guardamos ordenadas alfabéticamente
        setCategorias(Array.from(cats).sort());
      } catch (error) {
        console.error("Error al cargar categorías en Header:", error);
      }
    };
    fetchCategorias();
  }, []);

  const navigate = useNavigate();

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
    navigate("/productos");
  };

  const toggleMenu = () => {
    setMenuAbierto((prev) => !prev);
  };

  return (
    <header className="header-web">
      <div className="barra-celeste">
        <h1 className="texto-publicitario">¡Compra o el sol te matara!</h1>
      </div>

      <div className="header-content">
        <div className="logo-busqueda-group">
          <Link to="/" className="nombre-tienda">
            <img
              src="/images/tienda sol.png"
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
                <img src="/images/jojo.png" alt="Usuario" />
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

      <div
        className="d-flex align-items-center gap-0 border-0 rounded position-relative py-1 px-2"
        style={{
          backgroundColor: "#AF672C",
          display: "flex",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <Button
            as={Link}
            to="/productos"
            variant="light"
            style={{
              transform: "scaleY(.9)",
              letterSpacing: "1px",
              backgroundColor: "#AF672C",
              fontFamily: "Bagel Fat One",
              color: "white",
              border: "none",
            }}
          >
            Todo
          </Button>

          <Button
            as={Link}
            to="/productos/ofertas"
            variant="light"
            style={{
              transform: "scaleY(.9)",
              letterSpacing: "1px",
              backgroundColor: "#AF672C",
              fontFamily: "Bagel Fat One",
              color: "white",
              border: "none",
            }}
          >
            Ofertas
          </Button>

          <Button
            as={Link}
            to="/productos/nuevo"
            variant="light"
            style={{
              transform: "scaleY(.9)",
              letterSpacing: "1px",
              backgroundColor: "#AF672C",
              fontFamily: "Bagel Fat One",
              color: "white",
              border: "none",
            }}
          >
            Nuevo
          </Button>

          {/* --- DROPDOWN DINÁMICO --- */}
          <NavDropdown
            title={
              <span style={{ color: "white", fontWeight: "600" }}>
                Categorías
              </span>
            }
            id="categorias-dropdown"
            menuVariant="light"
            style={{
              transform: "scaleY(.9)",
              letterSpacing: "1px",
              backgroundColor: "#AF672C",
              fontFamily: "Bagel Fat One",
              color: "white",
              border: "none",
            }}
          >
            {/* Renderizamos las categorías si existen */}
            {categorias.length > 0 ? (
              categorias.map((cat, index) => (
                <NavDropdown.Item
                  key={index}
                  as={Link}
                  // Esto navega a ProductsPage y activa el filtro automáticamente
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

        <div style={{ marginLeft: "auto" }}>
          <Button
            as={Link}
            to="/mi+tienda"
            variant="light"
            style={{
              transform: "scaleY(.9)",
              letterSpacing: "1px",
              backgroundColor: "#AF672C",
              fontFamily: "Bagel Fat One",
              color: "white",
              border: "none",
            }}
          >
            Mis productos
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;