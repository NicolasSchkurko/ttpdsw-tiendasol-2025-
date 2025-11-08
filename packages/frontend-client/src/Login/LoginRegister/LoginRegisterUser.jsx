import Container from 'react-bootstrap/Container';
import ProgressBar from 'react-bootstrap/ProgressBar';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import Alert from 'react-bootstrap/Alert';
import { useState } from 'react';
import './LoginRegisterUser.css'; // <- agregamos CSS para los nodos
import { usernameYaExistente, emailYaExistente, telefonoYaExistente } from '../../Service/UsuarioService';


export default function LoginRegister() {
  const [paso, setPaso] = useState(1);
  const [progreso, setProgreso] = useState(0);
  const [error, setError] = useState('');

  // Campos
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

    const esEmailInvalido = () => {
        return (!email.includes('@')) || (email.length < 10) || (email.includes('"')) || (email.includes("'"))
    }

    const esTelefonoInvalido = () => {
        return !/^\d{6,}$/.test(telefono)
    }



  const avanzar = () => {
    switch(paso){
        case 1:
            if (esEmailInvalido()) {
                setError('Por favor, ingrese un correo electrónico válido.');
                return;
            }
            setError('');
            setPaso(2);
            setProgreso(33);
            break
        case 2:
            if (esTelefonoInvalido()) {
                setError('Ingrese solo números (mínimo 6 dígitos).');
                return;
            }
            setError('')
            setPaso(3);
            setProgreso(66); 
            break 
        case 3:
            if (username.trim() === '' || password.trim() === '') {
                setError('Debe completar todos los campos.');
                return;
            }
            setError('');
            setProgreso(100);
            alert('✅ Registro completado con éxito');
            break
    }
  };

  const retroceder = () => {
    if (paso > 1) {
      setPaso(paso - 1);
      setError('');

      if (paso === 2) setProgreso(0);
      else if (paso === 3) setProgreso(33);
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: '500px' }}>
      {/* Indicador visual de pasos */}
      <div className="progress-container mb-4">
        {/*<div className="steps">
          <div className={`step ${paso >= 1 ? 'active' : ''}`}>1</div>
          <div className={`step ${paso >= 2 ? 'active' : ''}`}>2</div>
          <div className={`step ${paso >= 3 ? 'active' : ''}`}>3</div>
        </div>
        */}
        <ProgressBar now={progreso} className="progress-line" />
        </div>

      <Card className="p-4 shadow-sm text-center">
        {error && (
          <Alert variant="danger" className="text-start">
            {error}
          </Alert>
        )}

        {/* === PASO 1 === */}
        {paso === 1 && (
          <>
            <h4 className="mb-2">
              ¡Bienvenido/a a <strong>Tienda Sol</strong>!
            </h4>
            <p className="text-muted mb-4">
              Para comenzar, ingresa tu correo electrónico.  
              Así podrás recibir nuestras ofertas y mantenerte en contacto.
            </p>

            <div className="d-flex justify-content-center mb-3">
              <Image
                src="/images/email.png"
                style={{ maxWidth: '100px', marginTop: '2rem', marginBottom: '2rem' }}
                roundedCircle
                alt="Email icon"
              />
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
                className="form-control mb-3"
                placeholder="ejemplo@correo.com"
              />
              <p className="text-muted mb-4">*Recuerde incluir el '@' en el email</p>
            </div>
          </>
        )}

        {/* === PASO 2 === */}
        {paso === 2 && (
          <>
            <h4 className="mb-2">
              ¡Perfecto, su email ha sido registrado <strong>exitosamente</strong>!
            </h4>
            <h5 className="mb-3">Continuemos con tu número de teléfono</h5>
            <p className="text-muted mb-4">
              Por favor, ingrese su número de teléfono para poder contactarnos con usted.
            </p>

            <div className="d-flex justify-content-center mb-3">
              <Image
                src="/images/phone.png"
                style={{ maxWidth: '100px', marginTop: '2rem', marginBottom: '2rem' }}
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
                className="form-control mb-3"
                placeholder="1564667906"
              />
            </div>
          </>
        )}

        {/* === PASO 3 === */}
        {paso === 3 && (
          <>
            <h4 className="mb-2">¡Listo, ya casi estamos por terminar!</h4>
            <p className="text-muted mb-4">
              Ahora crea tu nombre de perfil y contraseña.
            </p>

            <div className="d-flex justify-content-center mb-3">
              <Image
                src="/images/DefaultUserIcon.png"
                style={{ maxWidth: '100px', marginTop: '2rem', marginBottom: '2rem' }}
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
                className="form-control mb-3"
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
                className="form-control mb-3"
              />
            </div>
          </>
        )}

        <div className="d-flex justify-content-between mt-4">
          <Button variant="secondary" onClick={retroceder} disabled={paso === 1}>
            Atrás
          </Button>
          <Button variant="primary" onClick={avanzar}>
            {paso < 3 ? 'Siguiente' : 'Finalizar'}
          </Button>
        </div>
      </Card>
    </Container>
  );
}
