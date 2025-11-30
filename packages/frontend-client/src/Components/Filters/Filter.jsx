import React, { useState, useEffect } from "react";
import "./Filter.css";
// Importamos la función del servicio
import { getCategorias, obtenerRangoPrecios } from "../../Service/ProductosService";

function Filter({ onFilterChange, productos = [], categoriaInicial, onClearSearch }) {
  const [categoria, setCategoria] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");

  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);

  // Límites globales
  const [minGlobal, setMinGlobal] = useState(0);
  const [maxGlobal, setMaxGlobal] = useState(10000); 
  const [rangoCargado, setRangoCargado] = useState(false);

  // Sincronizar categoría inicial
  useEffect(() => {
    setCategoria(categoriaInicial || "");
  }, [categoriaInicial]);

  // Cargar datos
  useEffect(() => {
    const fetchData = async () => {
      try {
        const listaCategorias = await getCategorias();
        setCategoriasDisponibles(Array.isArray(listaCategorias) ? listaCategorias.sort() : []);

        const rango = await obtenerRangoPrecios();
        
        const safeMin = (rango && typeof rango.min === 'number') ? rango.min : 0;
        const safeMax = (rango && typeof rango.max === 'number') ? rango.max : 10000;

        setMinGlobal(safeMin);
        setMaxGlobal(safeMax);
        setRangoCargado(true);

        setPrecioMin(safeMin);
        setPrecioMax(safeMax);

      } catch (error) {
        console.error("Error cargando datos del filtro:", error);
      }
    };

    fetchData();
  }, []);

  // --- Helpers de Valores Activos ---
  const activeMin = precioMin !== "" && !isNaN(precioMin) ? Number(precioMin) : minGlobal;
  const activeMax = precioMax !== "" && !isNaN(precioMax) ? Number(precioMax) : maxGlobal;

  // --- Lógica Logarítmica ---
  // Usamos 1 como base mínima para evitar log(0) = -Infinity
  const minLog = Math.log(minGlobal > 0 ? minGlobal : 1);
  const maxLog = Math.log(maxGlobal > 0 ? maxGlobal : 10);

  const toLog = (value) => {
    if (value === null || value === undefined || isNaN(value)) return minLog;
    if (value <= 0) return minLog;
    return Math.log(value);
  };

  const fromLog = (logValue) => {
    if (isNaN(logValue)) return minGlobal;
    const val = Math.exp(logValue);
    return Math.round(val * 100) / 100;
  };

  // Porcentaje visual para la barra de color
  const getPercent = (value) => {
    if (minGlobal === maxGlobal) return 0;
    const safeValue = isNaN(value) ? minGlobal : value;
    // Clamping visual estricto
    if (safeValue >= maxGlobal) return 100;
    if (safeValue <= minGlobal) return 0;

    const currentLog = toLog(safeValue);
    const percent = ((currentLog - minLog) / (maxLog - minLog)) * 100;
    return Math.min(Math.max(percent, 0), 100);
  };

  const percentMin = getPercent(activeMin);
  const percentMax = getPercent(activeMax);

  const formatPriceFull = (amount) => {
    if (isNaN(amount)) return "$0.00";
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0, 
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilterChange({
      categoria: categoria || undefined,
      precioMin: precioMin !== "" ? parseFloat(precioMin) : undefined,
      precioMax: precioMax !== "" ? parseFloat(precioMax) : undefined,
    });
  };

  const handleClearFilters = () => {
    setPrecioMin(minGlobal);
    setPrecioMax(maxGlobal);
    setCategoria("");
    onFilterChange({});
    if (onClearSearch) onClearSearch();
  };

  if (!rangoCargado && productos.length === 0) return null;

  return (
    <aside className="filters-sidebar">
      <h3 className="filters-title">Filtros</h3>
      <form onSubmit={handleSubmit}>
        <div className="filter-group">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas</option>
            {categoriasDisponibles.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Precio</label>
          <div className="price-header">
            <span>{formatPriceFull(activeMin)}</span>
            <span className="separator">-</span>
            <span>{formatPriceFull(activeMax)}</span>
          </div>

          <div
            className="range-slider"
            style={{
              "--left-pos": `${percentMin}%`,
              "--right-pos": `${100 - percentMax}%`,
            }}
          >
            {/* Input Mínimo */}
            <input
              type="range"
              min={minLog}
              max={maxLog}
              step="any"
              // Si el valor activo está muy cerca del mínimo global, forzamos minLog para evitar errores de coma flotante
              value={activeMin <= minGlobal ? minLog : toLog(activeMin)}
              onChange={(e) => {
                const logVal = Number(e.target.value);
                // Si el usuario arrastra al mínimo absoluto, usamos minGlobal exacto
                if (logVal <= minLog + 0.0001) {
                    setPrecioMin(minGlobal);
                    return;
                }
                const val = fromLog(logVal);
                // Clamp: No puede ser mayor al max actual ni menor al min global
                const safeVal = Math.min(val, activeMax);
                setPrecioMin(Math.max(safeVal, minGlobal));
              }}
            />

            {/* Input Máximo */}
            <input
              type="range"
              min={minLog}
              max={maxLog}
              step="any"
              // SOLUCIÓN CLAVE: Si activeMax es igual o mayor al global, forzamos maxLog exacto.
              // Esto evita que el browser piense que el valor es mayor al max="...".
              value={activeMax >= maxGlobal ? maxLog : toLog(activeMax)}
              onChange={(e) => {
                const logVal = Number(e.target.value);
                // Snap al máximo: si está muy cerca del borde derecho, forzamos maxGlobal
                if (logVal >= maxLog - 0.0001) {
                    setPrecioMax(maxGlobal);
                    return;
                }
                
                const val = fromLog(logVal);
                // Clamp: No puede ser menor al min actual ni mayor al max global
                const safeVal = Math.max(val, activeMin);
                // Aseguramos matemáticamente que nunca supere el maxGlobal
                setPrecioMax(Math.min(safeVal, maxGlobal));
              }}
            />
          </div>
          
          <div className="price-limits-label">
            <span>{formatPriceFull(minGlobal)}</span>
            <span>{formatPriceFull(maxGlobal)}</span>
          </div>
        </div>

        <div className="filter-buttons">
          <button
            type="button"
            className="btn-limpiar"
            onClick={handleClearFilters}
          >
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