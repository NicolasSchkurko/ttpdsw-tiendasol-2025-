import Alert from 'react-bootstrap/Alert'

export default function WarningAlert({tipoMensaje, onClose}){

    return (

    <>
        <Alert variant="warning" dismissible onClose={onClose}>
        <Alert.Heading>Advertencia</Alert.Heading>
            <p>
                {tipoMensaje}
            </p>
        </Alert>

    </>

    )
}