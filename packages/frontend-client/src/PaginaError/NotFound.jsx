import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <div className="icon-404">
          <img 
            src="/images/error/sol_mareado.png" 
            alt="Sol mareado" 
            className="img-404"
            style={{ height: '120px', width: 'auto', marginBottom: '1rem' }} 
          />
        </div>
        <h1 className="title-404">404</h1>
        <h2 className="subtitle-404">¡Ups! Te perdiste en el espacio</h2>
        <p className="text-404">
          La página que buscas no existe o fue movida a otra dimensión.
        </p>
        
        <Link to="/" className="btn-home-404">
          Volver a la Tienda
        </Link>
      </div>
    </div>
  );
};

export default NotFound;