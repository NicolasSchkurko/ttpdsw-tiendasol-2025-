import React, { useState, useMemo } from 'react'; // Importamos useMemo
import './Filters.css';

/**
 * Componente de barra lateral para filtros.
 * @param {function} onFilterChange - Función para notificar al componente padre de los cambios.
 * @param {Array} productos - La lista de *todos* los productos para extraer categorías.
 */
function Filters({ onFilterChange, productos = [] }) { // Añadimos productos como prop
  const [precioMin, setPrecioMin] = useState('');
  const [precioMax, setPrecioMax] = useState('');
  const [categoria, setCategoria] = useState('');

  // 1. Extraemos dinámicamente las categorías de los productos
  // Usamos useMemo para que esto no se recalcule en cada render
  const CATEGORIAS = useMemo(() => {
    if (!productos || productos.length === 0) {
      return [];
    }
    // Usamos 'categoria' (minúscula) basado en tu mock de Productos.jsx
    const categoriasSet = new Set(productos.map(p => p.categoria));
    return Array.from(categoriasSet).sort(); // Las ordenamos alfabéticamente
  }, [productos]); // Se recalcula solo si 'productos' cambia

  // Maneja el envío del formulario de filtros
  const handleSubmit = (e) => {
    e.preventDefault();
    onFilterChange({
      // Usamos 'categoria' (minúscula)
      categoria: categoria || undefined, 
      precioMin: precioMin ? parseFloat(precioMin) : undefined,
      precioMax: precioMax ? parseFloat(precioMax) : undefined,
    });
  };

  // Limpia los filtros y notifica al padre
  const handleClearFilters = () => {
    setPrecioMin('');
    setPrecioMax('');
    setCategoria('');
    onFilterChange({}); // Envía un objeto vacío para limpiar
  };

  return (
    <aside className="filters-sidebar">
      <h3 className="filters-title">Filtros</h3>
      <form onSubmit={handleSubmit}>
        
        {/* Filtro por Categoría */}
        <div className="filter-group">
          <label htmlFor="categoria">Categoría</label>
          <select 
            id="categoria" 
            value={categoria} 
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas</option>
            {/* 2. Mapeamos las categorías dinámicas */}
            {CATEGORIAS.map(cat => (
              // Usamos la categoría tal cual (ej. "Tecnologia")
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Filtro por Precio */}
        <div className="filter-group">
          <label>Precio</label>
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min"
              value={precioMin}
              onChange={(e) => setPrecioMin(e.target.value)}
              min="0"
            />
            <span>-</span>
            <input
              type="number"
              placeholder="Max"
              value={precioMax}
              onChange={(e) => setPrecioMax(e.target.value)}
              min="0"
            />
          </div>
        </div>

        {/* Botones de acción */}
        <div className="filter-buttons">
          <button type="submit" className="btn-aplicar">Aplicar</button>
          <button type="button" className="btn-limpiar" onClick={handleClearFilters}>Limpiar</button>
        </div>
      </form>
    </aside>
  );
}

export default Filters;

