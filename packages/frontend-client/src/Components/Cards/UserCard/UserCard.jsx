import Card from 'react-bootstrap/Card'
import Container from 'react-bootstrap/Container'
import Badge from 'react-bootstrap/Badge'
import ListGroup from 'react-bootstrap/ListGroup'
import { useUser } from '../../../Context/UserContext'

export default function UserCard(){
    const {usuario} = useUser()
    
    return(
        <Container className="d-flex justify-content-center mt-4">
            <Card
              className="shadow-sm border-0"
              style={{ maxWidth: "400px", width: "100%" }}
            >
              <Card.Body className="text-center">
                <Card.Title className="mb-3">
                  <strong>Información del Usuario</strong>
                </Card.Title>

                <ListGroup variant="flush" className="text-start">
                  <ListGroup.Item>
                    <strong>Email:</strong> {usuario.email}
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <strong>Teléfono:</strong> {usuario.telefono}
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <strong>Rol:</strong>{" "}
                    <Badge bg="info" text="dark">
                      {usuario.rol}
                    </Badge>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
        </Container>
    )
}