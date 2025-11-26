import Container from "react-bootstrap/Container";
import ProgressBar from "react-bootstrap/ProgressBar";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Image from "react-bootstrap/Image";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import { useState } from "react";
import { useNavigate } from "react-router";
import "./LoginRegisterUser.css";
import Form from "react-bootstrap/Form";
import {
  usernameYaExistente,
  emailYaExistente,
  telefonoYaExistente,
  creacionUsuario,
} from "../../Service/UsuarioService";
import { useUser } from "../../Context/UserContext";
import Loading from "../../Components/Loading/Loading.jsx";

export default function LoginRegister() {
  const [estadoCargando, setEstadoCargando] = useState(false);
  const [paso, setPaso] = useState(1);
  const [progreso, setProgreso] = useState(0);
  const [error, setError] = useState("");
  const { login } = useUser();
  const navegate = useNavigate();
  // Campos

  const [rol, setRol] = useState("comprador");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const esEmailInvalido = () => {
    const regex = /^[a-zA-Z]{3,}@[a-zA-Z]{3,}\.com$/;
    return !regex.test(email);
  };

  const esTelefonoInvalido = () => {
    return !/^\d{6,}$/.test(telefono);
  };

  const avanzar = async () => {
    switch (paso) {
      case 1:
        if (esEmailInvalido()) {
          setError("Por favor, ingrese un correo electrónico válido.");
          return;
        }

        try {
          setEstadoCargando(true); // 🔹 Activamos el spinner

          const respuestaEmail = await emailYaExistente(email);

          if (respuestaEmail) {
            setError("Email ya registrado, por favor ingrese otro.");
            return;
          }

          setError("");
          setPaso(2);
          setProgreso(33);
        } finally {
          setEstadoCargando(false);
        }
        break;

      case 2:
        if (esTelefonoInvalido()) {
          setError("Ingrese solo números (mínimo 6 dígitos).");
          return;
        }

        try {
          setEstadoCargando(true);

          const respuestaTelefono = await telefonoYaExistente(telefono);

          if (respuestaTelefono) {
            setError("Este teléfono ya está registrado.");
            return;
          }

          setError("");
          setPaso(3);
          setProgreso(66);
        } finally {
          setEstadoCargando(false);
        }
        break;

      case 3:
        if (username.trim() === "" || password.trim() === "") {
          setError("Debe completar todos los campos.");
          return;
        }

        try {
          setEstadoCargando(true);

          const usuarioExiste = await usernameYaExistente(username);
          if (usuarioExiste) {
            setError("Nombre de usuario no disponible.");
            return;
          }

          setError("");
          setProgreso(100);

          const respuesta = await creacionUsuario(
            username,
            email,
            password,
            telefono,
            rol,
          );

          const usuarioNuevo = {
            id: respuesta.usuarioId,
            nombre: username,
            email,
            telefono,
            rol: "comprador",
          };

          login(usuarioNuevo);

          alert("✅ Registro completado con éxito");
          navegate("/");
        } catch (error) {
          setError(error.message);
        } finally {
          setEstadoCargando(false);
        }
        break;
    }
  };

  const retroceder = () => {
    if (paso > 1) {
      setPaso(paso - 1);
      setError("");

      if (paso === 2) setProgreso(0);
      else if (paso === 3) setProgreso(33);
    }
  };

  return (
    <Container
      className="mt-5"
      style={{ maxWidth: "500px", position: "relative" }}
    >
      {/* Spinner de carga */}
      {estadoCargando && (
        <div
          className="spinner-overlay"
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(255,255,255,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            borderRadius: "10px",
          }}
        >
          <Loading />
        </div>
      )}

      <div className="progress-container">
        <ProgressBar
          now={progreso}
          className="progress-line" />
      </div>

      <Card className="register-container">
        {error && (
          <Alert variant="danger" className="text-start">
            {error}
          </Alert>
        )}

        {/* === PASO 1 === */}
        {paso === 1 && (
          <>
            <h4 className="texto-mensaje">
              ¡Bienvenido/a a <strong>Tienda Sol</strong>!
            </h4>
            <p className="texto">
              Para comenzar, ingresa tu correo electrónico.
            </p>

            <div className="imagen-contenedor">
              <Image className="imagen-email" src="/images/Icons/email.png" />
            </div>

            <div className="text-start">
              <label htmlFor="emailInput" className="form-label fw-semibold">
                Correo electrónico
              </label>
              <input
                id="emailInput"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="barra-correo"
                placeholder="ejemplo@correo.com"
              />

              <ul
                className="text-muted small mt-3"
                style={{ lineHeight: "1.3" }}
              >
                <li>
                  Debe comenzar con <strong>al menos 3 letras</strong>.
                </li>
                <li>
                  Debe tener <strong>al menos 3 letras luego del '@'</strong>.
                </li>
                <li>
                  Debe finalizar con <strong>.com</strong>.
                </li>
              </ul>
            </div>
          </>
        )}

        {/* === PASO 2 === */}
        {paso === 2 && (
          <>
            <h4 className="texto-mensaje">
              ¡Perfecto, su email ha sido registrado{" "}
              <strong>exitosamente</strong>!
            </h4>
            <h5 className="texto">Continuemos con tu número de teléfono</h5>

            <div className="imagen-contenedor">
              <Image
                src="/images/Icons/phone.png"
                className="imagen-email"
                roundedCircle
                alt="Teléfono icon"
              />
            </div>

            <div className="text-start">
              <label htmlFor="telefonoInput" className="form-label fw-semibold">
                Teléfono
              </label>
              <input
                id="telefonoInput"
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className="barra-correo"
                placeholder="1564667906"
              />
            </div>
          </>
        )}

        {/* === PASO 3 === */}
        {paso === 3 && (
          <>
            <h4 className="texto-mensaje">¡Listo, ya casi estamos por terminar!</h4>
            <p className="texto">
              Ahora crea tu nombre de perfil y contraseña.
            </p>

            <div className="imagen-contenedor">
              <Image
                src="/images/Icons/DefaultUserIcon.png"
                className="imagen-email"
                roundedCircle
                alt="User icon"
              />
            </div>

            <div className="text-start">
              <label htmlFor="username" className="form-label fw-semibold">
                Nombre de usuario
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="barra-correo"
                placeholder="PedritoPistolas"
              />

              <label htmlFor="password" className="form-label fw-semibold">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="barra-correo"
              />

              <Form.Group className="mb-3 text-start">
                <Form.Label className="fw-semibold">Tipo de cuenta</Form.Label>
                <Form.Select
                  value={rol}
                  onChange={(e) => setRol(e.target.value)}
                  className="form-control"
                >
                  <option value="comprador">Comprador</option>
                  <option value="vendedor">Vendedor</option>
                  <option value="admin">Administrador</option>
                </Form.Select>
              </Form.Group>
            </div>
          </>
        )}

        <div className="d-flex justify-content-between mt-4">
          <Button
            variant=""
            className="boton"
            onClick={retroceder}
            disabled={paso === 1 || estadoCargando}
          >
            Atrás
          </Button>
          <Button
            variant=""
            className="boton"
            onClick={avanzar}
            disabled={estadoCargando}>
            {paso < 3 ? "Siguiente" : "Finalizar"}
          </Button>
        </div>
      </Card>
    </Container>
  );
}
