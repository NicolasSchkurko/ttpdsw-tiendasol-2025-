import { useState } from "react";
import './CardProductVendedor.css';

function CardProductVendedor({ item, onUpdate, onDelete }) {
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [precio, setPrecio] = useState(item.precio);
  const [stock, setStock] = useState(item.stock);

  const handleEdit = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleSave = () => {
    onUpdate({ ...item, precio, stock });
    setShowModal(false);
  };

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    onDelete(item.id);
    setShowConfirm(false);
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
  };

  // Función auxiliar para recortar texto
  const truncateTitle = (title, maxLength) => {
    if (!title) return "";
    if (title.length > maxLength) {
      return title.slice(0, maxLength) + "...";
    }
    return title;
  };

  return (
    <div className="card-vendedor">
      <img src={item.img} alt={item.name} className="card-vendedor-img" />
      <div className="card-vendedor-info">
        {/* Aquí aplicamos el recorte a 56 caracteres */}
        <h6 title={item.name}>{truncateTitle(item.name, 64)}</h6>
        <p className="card-vendedor-precio">Precio: ${item.precio}</p>
        <p className="card-vendedor-stock">Stock: {item.stock}</p>
      </div>
      <div className="card-vendedor-actions">
        <button className="card-vendedor-edit-btn" onClick={handleEdit}>Editar</button>
        <button className="card-vendedor-delete-btn" onClick={handleDeleteClick}>Eliminar</button>
      </div>
      {showConfirm && (
        <div className="card-vendedor-modal-overlay">
          <div className="card-vendedor-modal card-vendedor-modal-center">
            <h3 className="card-vendedor-modal-title">¿Seguro que querés eliminar esta publicación?</h3>
            <div className="card-vendedor-actions">
              <button onClick={handleCancelDelete} className="card-vendedor-modal-cancel">Cancelar</button>
              <button onClick={handleConfirmDelete} className="card-vendedor-modal-delete">Eliminar</button>
            </div>
          </div>
        </div>
      )}
      {showModal && (
        <div className="card-vendedor-modal-overlay">
          <div className="card-vendedor-modal">
            <button className="card-vendedor-modal-close" onClick={handleClose}>&times;</button>
            <h3>Editar producto</h3>
            <div className="card-vendedor-modal-form">
              <label>
                Precio:
                <input type="number" value={precio} onChange={e => setPrecio(e.target.value)} min={0} />
              </label>
              <label>
                Stock:
                <input type="number" value={stock} onChange={e => setStock(e.target.value)} min={0} />
              </label>
            </div>
            <div className="card-vendedor-modal-actions">
              <button onClick={handleSave} className="card-vendedor-modal-save">Guardar</button>
              <button onClick={handleClose} className="card-vendedor-modal-cancel">Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CardProductVendedor;