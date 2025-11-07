import Container from 'react-bootstrap/Container';
import Tab from 'react-bootstrap/Tab'
import Tabs from 'react-bootstrap/Tabs'
import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup';
import Badge from 'react-bootstrap/Badge';
import { useUser } from '../Context/UserContext';

export default function ConfigurationProfile(){
    const {usuario} = useUser()

    return(
        <>
        <Tabs
            defaultActiveKey="profile"
            id="fill-tab"
            className="mb-3"
            fill
        >
            <Tab eventKey="pedido" title="Estado de pedidos">
                 <Container fluid="md">
                    <></>
                </Container>
            </Tab>
            <Tab eventKey="profile" title="Profile">
                <Container className="mt-4 d-flex justify-content-center">
                    <Card  className="shadow-sm border-0" style={{ maxWidth: "400px", width: "100%" }}>
                        <Card.Body class="text-center">
                            <Card.Title className="mb-3">
                                    <strong>{usuario.nombre}</strong>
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
            </Tab>
        </Tabs>
        </>
    )
}