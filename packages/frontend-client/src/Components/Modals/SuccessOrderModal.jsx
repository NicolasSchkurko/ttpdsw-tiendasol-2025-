import React from "react";
import "./SuccessOrderModal.css";
import { LuCircleCheck } from "react-icons/lu"; 

export default function SuccessOrderModal({ message }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content-success">
        <span className="modal-icon">
          {/* CAMBIO AQUÍ TAMBIÉN */}
          <LuCircleCheck />
        </span>
        <h2 className="modal-title">¡Pedido Confirmado!</h2>
        <p className="modal-message">{message}</p>
      </div>
    </div>
  );
}