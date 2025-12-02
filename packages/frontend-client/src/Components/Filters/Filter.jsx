import React, { useState, useEffect, useRef } from "react";
import "./Filter.css";
import { getCategorias, obtenerRangoPrecios } from "../../Service/ProductosService";
import Loading from "../Loading/Loading"; 

function Filter({ onFilterChange, categoriaInicial, onClearSearch }) {

  const [categoria, setCategoria] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");

  const [menuAbierto, setMenuAbierto] = useState(false);
  const dropdownRef = useRef(null); 

  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
  const [minGlobal, setMinGlobal] = useState(0);
  const [maxGlobal, setMaxGlobal] = useState(10000); 
  const [cargandoDatos, setCargandoDatos] = useState(true);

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

  useEffect(() => {
    setCategoria(categoriaInicial || "");
    setPrecioMin("");
    setPrecioMax("");
  }, [categoriaInicial]);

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
    const nuevaCategoria = cat === categoria ? "" : cat;
    setCategoria(nuevaCategoria);
    setMenuAbierto(false); 
  };

  if (cargandoDatos) {
    return (
      <aside className="filters-sidebar">
         <div style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Loading />
         </div>
      </aside>
    );
  }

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
        
        <div className="filter-group" ref={dropdownRef}>
          <label>Categoría</label>
          
          <div className="custom-dropdown-wrapper">
            <button 
              type="button" 
              className="category-dropdown-btn"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              <span>
                {categoria ? `Categoría: ${categoria}` : "Seleccionar Categoría"}
              </span>
              <span className="arrow-icon">{menuAbierto ? "▲" : "▼"}</span>
            </button>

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