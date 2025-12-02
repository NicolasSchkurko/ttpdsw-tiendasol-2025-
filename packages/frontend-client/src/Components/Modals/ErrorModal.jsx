import React from "react";
import "./ErrorModal.css";
import { LuCircleAlert } from "react-icons/lu"; 

export default function ErrorModal({ message, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content-error">
        <span className="modal-icon-error">
          {/* CAMBIO AQUÍ TAMBIÉN */}
          <LuCircleAlert />
        </span>
        <h2 className="modal-title-error">¡Ups! Algo salió mal</h2>
        <p className="modal-message-error">{message}</p>
        
        <button className="modal-close-btn" onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  );
}