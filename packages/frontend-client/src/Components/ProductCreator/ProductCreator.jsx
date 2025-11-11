import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card"
import Col from "react-bootstrap/Col"
import Row from "react-bootstrap/Row"
export default function ProductCreator() {
  const [producto, setProducto] = useState({
    name: "",
    categoria: "",
    img: "",
    precio: "",
    descripcion: "",
    stock: "",
    vendedor: ""
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "img" && files && files[0]) {
      const fileURL = URL.createObjectURL(files[0]);
      setProducto({ ...producto, img: fileURL });
      setPreview(fileURL);
    } else if (name === "stock") {
      const stockValue = Math.max(0, Number(value)); // evita valores negativos
      setProducto({ ...producto, stock: stockValue });
    } else {
      setProducto({ ...producto, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Producto creado:", producto);
    alert("Producto creado con éxito 🎉");
  };

  return (
    <Card className="p-4 shadow" style={{ maxWidth: "600px", margin: "auto" }}>
      <h3 className="text-center mb-4">Crear Nuevo Producto</h3>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre del producto</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={producto.name}
            onChange={handleChange}
            placeholder="Ej: Celular Galaxy S24 Ultra"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Categoría</Form.Label>
          <Form.Control
            type="text"
            name="categoria"
            value={producto.categoria}
            onChange={handleChange}
            placeholder="Ej: Tecnología"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="descripcion"
            value={producto.descripcion}
            onChange={handleChange}
            placeholder="Ej: Smartphone de alta gama con 256GB de almacenamiento"
            required
          />
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Precio</Form.Label>
              <Form.Control
                type="number"
                name="precio"
                value={producto.precio}
                onChange={handleChange}
                min="1"
                placeholder="Ej: 1800"
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                name="stock"
                value={producto.stock}
                onChange={handleChange}
                min="0"
                placeholder="Ej: 15"
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Vendedor</Form.Label>
          <Form.Control
            type="text"
            name="vendedor"
            value={producto.vendedor}
            onChange={handleChange}
            placeholder="Ej: GameWorld"
            required
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Imagen del producto</Form.Label>
          <Form.Control
            type="file"
            name="img"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </Form.Group>

        {preview && (
          <div className="text-center mb-3">
            <img
              src={preview}
              alt="Vista previa"
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "8px",
                border: "2px solid #ddd"
              }}
            />
          </div>
        )}

        <div className="text-center">
          <Button type="submit" variant="primary">
            Crear producto
          </Button>
        </div>
      </Form>
    </Card>
  );
}