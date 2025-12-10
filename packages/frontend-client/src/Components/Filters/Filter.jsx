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
  const [minGlobal, setMinGlobal] = useState(1); // Iniciamos en 1 para evitar log(0)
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

        const minRedondeado = Math.floor(rawMin / 100) * 100; 
        const maxRedondeado = Math.ceil(rawMax / 1000) * 1000; 

        // --- CORRECCIÓN AQUÍ: MÍNIMO SIEMPRE 1 ---
        // Si el mínimo es 0, lo pasamos a 1 para que el logaritmo funcione bien
        setMinGlobal(minRedondeado < 1 ? 1 : minRedondeado);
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

  // --- LÓGICA LOGARÍTMICA CORREGIDA (Base 1) ---

  const valMin = precioMin !== "" ? Number(precioMin) : minGlobal;
  const valMax = precioMax !== "" ? Number(precioMax) : maxGlobal;

  // Aseguramos que minLog se base en al menos 1
  const minLog = Math.log(Math.max(1, minGlobal));
  const maxLog = Math.log(Math.max(10, maxGlobal));

  const toLog = (value) => {
    // Si el valor es menor o igual a 1, devolvemos el log mínimo
    if (value <= 1) return minLog;
    return Math.log(value);
  };

  const fromLog = (logValue) => {
    const val = Math.exp(logValue);
    // Redondeo inteligente según la magnitud
    if (val > 1000) return Math.round(val / 100) * 100; 
    if (val > 100) return Math.round(val / 10) * 10;
    // Forzamos que nunca devuelva menos de 1
    return Math.max(1, Math.round(val));
  };

  const getPercent = (value) => {
    // Protección: valor mínimo visual es 1
    const safeValue = value < 1 ? 1 : value;
    const currentLog = Math.log(safeValue);
    
    if (maxLog === minLog) return 0;

    const percent = ((currentLog - minLog) / (maxLog - minLog)) * 100;
    return Math.min(Math.max(percent, 0), 100);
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
              min={minLog} 
              max={maxLog} 
              step="0.01"
              value={toLog(valMin)}
              onChange={(e) => {
                const newVal = fromLog(parseFloat(e.target.value));
                if (newVal < valMax) setPrecioMin(newVal); 
              }}
            />
            <input 
              type="range"
              min={minLog} 
              max={maxLog} 
              step="0.01"
              value={toLog(valMax)}
              onChange={(e) => {
                const newVal = fromLog(parseFloat(e.target.value));
                if (newVal > valMin) setPrecioMax(newVal); 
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