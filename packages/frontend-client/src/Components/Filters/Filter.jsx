import React, { useState, useEffect } from "react";
import "./Filter.css";
import { getCategorias, obtenerRangoPrecios } from "../../Service/ProductosService";

function Filter({ onFilterChange, categoriaInicial, onClearSearch }) {
  // --- Estados Locales del Formulario ---
  const [categoria, setCategoria] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");

  // --- Datos de Referencia (Base de datos) ---
  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
  const [minGlobal, setMinGlobal] = useState(0);
  const [maxGlobal, setMaxGlobal] = useState(10000); 
  const [cargandoDatos, setCargandoDatos] = useState(true);

  // 1. Cargar datos globales (Solo una vez al montar)
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const cats = await getCategorias();
        setCategoriasDisponibles(Array.isArray(cats) ? cats.sort() : []);

        const rango = await obtenerRangoPrecios();
        const globalMin = (rango && typeof rango.min === 'number') ? rango.min : 0;
        const globalMax = (rango && typeof rango.max === 'number') ? rango.max : 10000;

        setMinGlobal(globalMin);
        setMaxGlobal(globalMax);
        setCargandoDatos(false);
      } catch (error) {
        console.error("Error filter data:", error);
      }
    };
    cargarDatos();
  }, []);

  // 2. Escuchar cambios del Header (URL)
  // Si cambia la URL, actualizamos SOLO lo visual, sin disparar fetch
  useEffect(() => {
    setCategoria(categoriaInicial || "");
    // Si viene una nueva categoría del header, limpiamos los precios visuales
    setPrecioMin("");
    setPrecioMax("");
  }, [categoriaInicial]);

  // --- Manejadores ---

  const handleSubmit = (e) => {
    e.preventDefault();
    // AQUI es el único lugar donde el Filtro tiene permiso de actualizar la página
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
    onFilterChange({}); // Limpia todo en el padre
    if (onClearSearch) onClearSearch();
  };

  // --- Renderizado ---

  if (cargandoDatos) return <div className="filters-sidebar"><p>Cargando...</p></div>;

  // Valores seguros para los inputs (Evita que se traben)
  const valMin = precioMin !== "" ? precioMin : minGlobal;
  const valMax = precioMax !== "" ? precioMax : maxGlobal;

  // Cálculo simple de porcentaje para la barra de color
  const getPercent = (v) => Math.round(((v - minGlobal) / (maxGlobal - minGlobal)) * 100);

  return (
    <aside className="filters-sidebar">
      <h3 className="filters-title">Filtros</h3>
      <form onSubmit={handleSubmit}>
        
        {/* Selector de Categoría */}
        <div className="filter-group">
          <label>Categoría</label>
          <select 
            value={categoria} 
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas</option>
            {categoriasDisponibles.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Sliders de Precio */}
        <div className="filter-group">
          <label>Precio: ${valMin} - ${valMax}</label>
          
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
                if (val < valMax) setPrecioMin(val); // Evita cruzar
              }}
            />
            <input 
              type="range"
              min={minGlobal} max={maxGlobal}
              value={valMax}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > valMin) setPrecioMax(val); // Evita cruzar
              }}
            />
          </div>
        </div>

        {/* Botones */}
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