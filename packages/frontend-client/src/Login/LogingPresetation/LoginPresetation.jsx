import "./LoginPresentation.css";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useUser } from "../../Context/UserContext";
import { TipoUsuario } from "../../utils/enums";
import { Link } from "react-router-dom";
import { loginUsuario } from "../../Service/UsuarioService";
import Spinner from "react-bootstrap/Spinner";
import WarningAlert from "../../Components/Alerts/WarningAlert";

export default function LoginPresentation() {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const { login } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setErrorMsg("Por favor completá todos los campos.");
      setShowAlert(true)
      return;
    }

    setLoading(true);

    try {
      const usuarioEncontradoDB = await loginUsuario(email, password);

      const usuarioEncontrado = usuarioEncontradoDB.usuario;

      if (!usuarioEncontrado) {
        setErrorMsg("Email o contraseña incorrectos.");
        setShowAlert(true)
        setLoading(false);
        return;
      }

      login({
        id: usuarioEncontrado.id,
        nombre: usuarioEncontrado.nombre,
        telefono: usuarioEncontrado.telefono,
        email: usuarioEncontrado.email,
        rol: usuarioEncontrado.tipo || TipoUsuario.COMPRADOR,
      });

      navigate("/");
    } catch (error) {
      setErrorMsg("Hubo un problema con el servidor. Intentalo más tarde.");
      setShowAlert(true)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-pres-container">
      <div className="login-pres-card">
        <h2 className="login-title">Ingrese a su cuenta</h2>

        {showAlert && (
          <WarningAlert
            tipoMensaje={errorMsg}
            onClose={() => setShowAlert(false)}
          />
        )}

        {loading ? (
          <div className="spinner-fullscreen">
            <Spinner animation="border" variant="warning" role="status" />
            <p className="loading-text">Verificando credenciales...</p>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tuemail@gmail.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña:</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresá tu contraseña"
              />
            </div>

            <Link to="/login/register" className="text-button">
              ¿Aún no te has registrado? ¡Hazlo ahora!
            </Link>

            <button type="submit" className="button">
              Entrar
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
