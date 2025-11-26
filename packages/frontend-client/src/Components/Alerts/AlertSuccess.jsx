import Alert from "react-bootstrap/Alert";
import { useState } from "react";

export default function SuccessAlert({ tipoMensaje, onClose }) {
  const [show, setShow] = useState(true);

  const handleClose = () => {
    setShow(false);
    onClose && onClose();
  };

  return (
    <>
      {show && (
        <Alert variant="success" dismissible onClose={handleClose}>
          <Alert.Heading>Operación Exitosa</Alert.Heading>
          <p>{tipoMensaje}</p>
        </Alert>
      )}
    </>
  );
}
