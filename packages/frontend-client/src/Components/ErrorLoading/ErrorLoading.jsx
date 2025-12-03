import "./ErrorLoading.css";

export default function ErrorLoading({ errorMessage }) {
  return (
    <div className="error-loading-container">
      <div className="error-loading-card">
        <div className="error-icon-wrapper">
          <img
            src="/images/error/sol_mareado.png"
            alt="Error"
            className="error-image"
          />
        </div>
        <h2 className="error-title">¡Ups!</h2>
        <p className="error-message">{errorMessage || "Ocurrió un error inesperado."}</p>
      </div>
    </div>
  );
}