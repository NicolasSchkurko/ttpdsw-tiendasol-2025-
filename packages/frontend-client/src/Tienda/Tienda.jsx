import { useState } from 'react';
import './Tienda.css';
import Pedidos from '../Components/Pedido/Pedidos';
import { useUser } from '../Context/UserContext';

const Tienda = () => {
  const { usuario } = useUser();
  const [pestañaActiva, setPestañaActiva] = useState('pedidos');
  const [filtroEstado, setFiltroEstado] = useState('pendiente');

  return (
    <div className="tienda-contenedor">
      {/* Pestañas superiores */}
      <div className="ventas-tabs">
        <button
          className={pestañaActiva === 'pedidos' ? 'activo' : ''}
          onClick={() => setPestañaActiva('pedidos')}
        >
          Pedidos
        </button>
        <button
          className={pestañaActiva === 'productos' ? 'activo' : ''}
          onClick={() => setPestañaActiva('productos')}
        >
          Productos
        </button>
      </div>

      {/* Panel de contenido */}
      <div className="ventas-panel">
        {pestañaActiva === 'pedidos' && (
          <div className="panel-pedidos">
            {/* Panel lateral con leyenda y selector */}
            <aside className="tienda-sidebar">
              <h4>Pedidos</h4>
              <ul className="estado-leyenda">
                <li><span className="estado-dot pendiente"></span> pendientes</li>
                <li><span className="estado-dot confirmados"></span> confirmados</li>
                <li><span className="estado-dot en-preparacion"></span> en preparación</li>
                <li><span className="estado-dot rechazado"></span> rechazados</li>
                <li><span className="estado-dot realizado"></span> realizados</li>
              </ul>

              <div className="selector-estado">
                <label htmlFor="estado-select">Filtrar por estado:</label>
                <select
                  id="estado-select"
                  value={filtroEstado}
                  onChange={(e) => setFiltroEstado(e.target.value)}
                >
                  <option value="pendiente">Pendientes</option>
                  <option value="entregado">Entregados</option>
                  <option value="en_proceso">En procesos</option>
                  <option value="cancelado">Cancelados</option>
                  <option value="enviado">Enviados</option>
                </select>
              </div>
            </aside>

            {/* Listado de pedidos */}
            <div className="panel-pedidos-listado">
              <Pedidos usuario={usuario} modoVendedor filtroEstado={filtroEstado} />
            </div>
          </div>
        )}

        {pestañaActiva === 'productos' && (
          <p>🛍️ Aquí podrías mostrar tus productos publicados.</p>
        )}
      </div>
    </div>
  );
};

export default Tienda;