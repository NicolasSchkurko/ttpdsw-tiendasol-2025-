import React, { useState, useEffect, useRef } from "react";
import "./Filter.css";
import { getCategorias, obtenerRangoPrecios } from "../../Service/ProductosService";
import { LuChevronDown, LuChevronUp } from "react-icons/lu"; // Si tienes react-icons, sino usa texto "v"

function Filter({ onFilterChange, categoriaInicial, onClearSearch }) {
  // --- Estados Locales ---
  const [categoria, setCategoria] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");
  
  // Estado para el menú desplegable
  const [menuAbierto, setMenuAbierto] = useState(false);
  const dropdownRef = useRef(null); // Referencia para detectar clics fuera

  // --- Datos de Referencia ---
  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
  const [minGlobal, setMinGlobal] = useState(0);
  const [maxGlobal, setMaxGlobal] = useState(10000); 
  const [cargandoDatos, setCargandoDatos] = useState(true);

  // 1. Cargar datos globales
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const cats = await getCategorias();
        setCategoriasDisponibles(Array.isArray(cats) ? cats.sort() : []);

        const rango = await obtenerRangoPrecios();
        const rawMin = (rango && typeof rango.min === 'number') ? rango.min : 0;
        const rawMax = (rango && typeof rango.max === 'number') ? rango.max : 10000;

        const minRedondeado = Math.floor(rawMin / 1000) * 1000; 
        const maxRedondeado = Math.ceil(rawMax / 1000) * 1000; 

        setMinGlobal(rawMin < 0 ? 0 : minRedondeado);
        setMaxGlobal(maxRedondeado);
        setCargandoDatos(false);
      } catch (error) {
        console.error("Error filter data:", error);
      }
    };
    cargarDatos();
  }, []);

  // 2. Escuchar cambios del Header (URL)
  useEffect(() => {
    setCategoria(categoriaInicial || "");
    setPrecioMin("");
    setPrecioMax("");
  }, [categoriaInicial]);

  // 3. Cerrar el menú si se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuAbierto(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuAbierto]);

  // --- Manejadores ---
  const handleSubmit = (e) => {
    e.preventDefault();
    aplicarFiltros();
  };

  const aplicarFiltros = () => {
    onFilterChange({
      categoria: categoria || undefined,
      precioMin: precioMin !== "" ? Number(precioMin) : undefined,
      precioMax: precioMax !== "" ? Number(precioMax) : undefined,
    });
  };

  const handleLimpiar = () => {
    setCategoria("");
    setPrecioMin("");
    setPrecioMax("");
    onFilterChange({});
    if (onClearSearch) onClearSearch();
  };

  const handleCategoriaClick = (cat) => {
    // Si clickeas la misma, se deselecciona. Si es distinta, se selecciona.
    const nuevaCategoria = cat === categoria ? "" : cat;
    setCategoria(nuevaCategoria);
    setMenuAbierto(false); // Cerramos el menú al seleccionar
  };

  // --- Renderizado ---
  if (cargandoDatos) return <div className="filters-sidebar"><p>Cargando...</p></div>;

  const valMin = precioMin !== "" ? precioMin : minGlobal;
  const valMax = precioMax !== "" ? precioMax : maxGlobal;

  const getPercent = (v) => {
    if (maxGlobal === minGlobal) return 0;
    return Math.round(((v - minGlobal) / (maxGlobal - minGlobal)) * 100);
  };

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0, 
      maximumFractionDigits: 0,
      useGrouping: false,
    }).format(amount);
  };

  return (
    <aside className="filters-sidebar">
      <h3 className="filters-title">Filtros</h3>
      <form onSubmit={handleSubmit}>
        
        {/* --- NUEVO BOTÓN DESPLEGABLE DE CATEGORÍA --- */}
        <div className="filter-group" ref={dropdownRef}>
          <label>Categoría</label>
          
          <div className="custom-dropdown-wrapper">
            {/* El Botón que abre/cierra */}
            <button 
              type="button" 
              className="category-dropdown-btn"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              <span>
                {categoria ? `Categoría: ${categoria}` : "Seleccionar Categoría"}
              </span>
              {/* Flechita simple con texto si no usas iconos */}
              <span className="arrow-icon">{menuAbierto ? "▲" : "▼"}</span>
            </button>

            {/* La Lista Desplegable (Solo se ve si menuAbierto es true) */}
            {menuAbierto && (
              <div className="category-list-container floating-list">
                <div 
                  className={`category-item ${categoria === "" ? "selected" : ""}`}
                  onClick={() => handleCategoriaClick("")}
                >
                  Todas
                </div>
                {categoriasDisponibles.map((c) => (
                  <div 
                    key={c} 
                    className={`category-item ${categoria === c ? "selected" : ""}`}
                    onClick={() => handleCategoriaClick(c)}
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sliders de Precio */}
        <div className="filter-group">
          <label>Precio</label>
          <div className="price-header">
            <span>{formatPrice(valMin)}</span>
            <span className="separator">-</span>
            <span>{formatPrice(valMax)}</span>
          </div>
          
          <div className="range-slider" style={{
            "--left-pos": `${getPercent(valMin)}%`,
            "--right-pos": `${100 - getPercent(valMax)}%`
          }}>
            <input 
              type="range"
              min={minGlobal} max={maxGlobal}
              value={valMin}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val < valMax - 100) setPrecioMin(val); 
              }}
            />
            <input 
              type="range"
              min={minGlobal} max={maxGlobal}
              value={valMax}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > valMin + 100) setPrecioMax(val); 
              }}
            />
          </div>
          
          <div className="price-header" style={{ fontSize: '0.75rem', color: '#888', marginTop: '5px' }}>
             <span>{formatPrice(minGlobal)}</span>
             <span>{formatPrice(maxGlobal)}</span>
          </div>
        </div>

        <div className="filter-buttons">
          <button type="button" className="btn-limpiar" onClick={handleLimpiar}>
            Limpiar
          </button>
          <button type="submit" className="btn-aplicar">
            Aplicar
          </button>
        </div>

      </form>
    </aside>
  );
}

export default Filter;