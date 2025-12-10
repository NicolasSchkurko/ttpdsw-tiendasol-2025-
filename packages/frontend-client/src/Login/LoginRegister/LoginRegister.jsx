import "./LoginRegister.css";

export default function LoginRegister() {
  return (
    <div className="register-container">
      <h2>Registro de Usuario</h2>
      <form className="register-form">
        <div className="form-group">
          <label htmlFor="username">Nombre de usuario:</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Ingresá tu nombre de usuario"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Ingresá tu contraseña"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Correo electrónico:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Ingresá tu email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Teléfono:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Ingresá tu número de teléfono"
          />
        </div>

        <button type="submit" className="register-button">
          Registrarse
        </button>
      </form>
    </div>
  );
}
