import React, { useState, useMemo, useEffect } from "react";
import "./Filter.css";

function Filter({ onFilterChange, productos = [], categoriaInicial }) {
  const [categoria, setCategoria] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");

  useEffect(() => {
    setCategoria(categoriaInicial || "");
  }, [categoriaInicial]);

  const { minGlobal, maxGlobal, categoriasDisponibles } = useMemo(() => {
    if (!productos || productos.length === 0) {
      return { minGlobal: 0, maxGlobal: 10000, categoriasDisponibles: [] };
    }

    let min = Infinity;
    let max = -Infinity;
    const cats = new Set();

    productos.forEach((p) => {
      const precio = parseFloat(p.precio);
      if (!isNaN(precio)) {
        if (precio < min) min = precio;
        if (precio > max) max = precio;
      }
      if (p.categoria) cats.add(p.categoria);
    });

    if (min === Infinity) min = 0;
    if (max === -Infinity) max = 10000;

    return {
      minGlobal: min,
      maxGlobal: max,
      categoriasDisponibles: Array.from(cats).sort(),
    };
  }, [productos]);

  useEffect(() => {
    if (productos.length > 0) {
      if (precioMin === "" || precioMin < minGlobal) setPrecioMin(minGlobal);
      if (precioMax === "" || precioMax > maxGlobal) setPrecioMax(maxGlobal);
    }
  }, [minGlobal, maxGlobal, productos.length]);

  const minLog = Math.log(minGlobal > 0 ? minGlobal : 1);
  const maxLog = Math.log(maxGlobal > 0 ? maxGlobal : 10);

  const toLog = (value) => {
    if (value <= 0) return minLog;
    return Math.log(value);
  };

  const fromLog = (logValue) => {
    const val = Math.exp(logValue);
    return Math.round(val * 100) / 100;
  };

  const getPercent = (value) => {
    if (minGlobal === maxGlobal) return 0;
    const currentLog = toLog(value || minGlobal);
    const percent = ((currentLog - minLog) / (maxLog - minLog)) * 100;
    return Math.min(Math.max(percent, 0), 100);
  };

  const percentMin = getPercent(precioMin !== "" ? precioMin : minGlobal);
  const percentMax = getPercent(precioMax !== "" ? precioMax : maxGlobal);

  const formatPriceFull = (amount) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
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
  };

  if (productos.length === 0) return null;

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
            <span>
              {formatPriceFull(precioMin !== "" ? precioMin : minGlobal)}
            </span>
            <span className="separator">-</span>
            <span>
              {formatPriceFull(precioMax !== "" ? precioMax : maxGlobal)}
            </span>
          </div>

          <div
            className="range-slider"
            style={{
              "--left-pos": `${percentMin}%`,
              "--right-pos": `${100 - percentMax}%`,
            }}
          >
            <input
              type="range"
              min={minLog}
              max={maxLog}
              step="any"
              value={Math.min(
                Math.max(
                  toLog(precioMin !== "" ? precioMin : minGlobal),
                  minLog,
                ),
                maxLog,
              )}
              onChange={(e) => {
                const val = fromLog(Number(e.target.value));
                const safeVal = Math.min(val, precioMax || maxGlobal);
                setPrecioMin(safeVal);
              }}
            />

            <input
              type="range"
              min={minLog}
              max={maxLog}
              step="any"
              value={Math.min(
                Math.max(
                  toLog(precioMax !== "" ? precioMax : maxGlobal),
                  minLog,
                ),
                maxLog,
              )}
              onChange={(e) => {
                const val = fromLog(Number(e.target.value));
                const safeVal = Math.max(val, precioMin || minGlobal);
                setPrecioMax(safeVal);
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.75rem",
              color: "#888",
            }}
          >
            <span>{formatPriceFull(minGlobal)}</span>
            <span>{formatPriceFull(maxGlobal)}</span>
          </div>
        </div>

        <div className="filter-buttons">
          <button type="submit" className="btn-aplicar">
            Aplicar
          </button>
          <button
            type="button"
            className="btn-limpiar"
            onClick={handleClearFilters}
          >
            Limpiar
          </button>
        </div>
      </form>
    </aside>
  );
}

export default Filter;
