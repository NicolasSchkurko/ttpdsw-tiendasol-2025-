import Alert from 'react-bootstrap/Alert'
import { useState } from 'react'
import Button from 'react-bootstrap/esm/Button'

export default function AlertError({tipoError}){
    const [show, setShow] = useState(true);

    return (
    <>
      <Alert show={show} variant="danger">
        <Alert.Heading>Alerta de ERROR</Alert.Heading>
        <p>
          {tipoError}
        </p>
        <hr />
        <div className="d-flex justify-content-end">
          <Button onClick={() => setShow(false)} variant="outline-danger">
            Close me
          </Button>
        </div>
      </Alert>

      {!show && <Button onClick={() => setShow(true)}>Show Alert</Button>}
    </>
    )
}