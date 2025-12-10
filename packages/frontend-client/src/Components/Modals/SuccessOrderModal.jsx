import React from "react";
import "./SuccessOrderModal.css";
import { LuCircleCheck } from "react-icons/lu"; 

export default function SuccessOrderModal({ title,message}) {
  return (
    <div className="modal-overlay">
      <div className="modal-content-success">
        <span className="modal-icon">
          <LuCircleCheck />
        </span>
        <h2 className="modal-title">{title}</h2>
        <p className="modal-message">{message}</p>
      </div>
    </div>
  );
}