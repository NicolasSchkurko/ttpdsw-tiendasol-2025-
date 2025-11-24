import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { useUser } from "../../Context/UserContext";

export default function ProductCreator({ onCreado }) {
  const { usuario } = useUser();
  const [producto, setProducto] = useState({
    name: "",
    categoria: "",
    imgFile: [],
    precio: "",
    descripcion: "",
    stock: "",
    vendedor: usuario ? usuario.id : "",
  });
  const [preview, setPreview] = useState(null);

  if (!usuario) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: '#dc3545' }}>Debes estar logueado para crear productos.</div>;
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "imagenes" && files && files.length > 0) {
      const validFiles = Array.from(files).filter(
        (file) => file.size <= 2 * 1024 * 1024,
      );

      if (validFiles.length !== files.length) {
        alert("Una o más imágenes superan los 2MB");
        return;
      }

      const previews = validFiles.map((file) => URL.createObjectURL(file));
      setProducto({ ...producto, imgFiles: validFiles });
      setPreview(previews);
    } else if (name === "stock") {
      const stockValue = Math.max(0, Number(value));
      setProducto({ ...producto, stock: stockValue });
    } else {
      setProducto({ ...producto, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("titulo", producto.name);
    formData.append("categorias", JSON.stringify([producto.categoria]));
    formData.append("descripcion", producto.descripcion);
    formData.append("precioUnitario", producto.precio);
    formData.append("stock", producto.stock);
    formData.append("vendedorId", producto.vendedor);
    
    // CORRECCIÓN 1 y 2: Ajuste de moneda y agregado de disponible
    formData.append("moneda", "ARG");
    formData.append("disponible", "true"); 

    // Verificamos que imgFiles exista antes de recorrerlo
    if (producto.imgFiles) {
        producto.imgFiles.forEach((file) => {
            formData.append("imagenes", file);
        });
    }

    try {
        const res = await fetch(
            "http://localhost:3000/api/productos/con-imagenes",
            {
                method: "POST",
                body: formData,
            },
        );

        if (res.ok) {
            if (onCreado) onCreado();
            
            // CORRECCIÓN 3: Reseteo correcto de las variables
            setProducto({
                name: "",
                categoria: "",
                imgFiles: [], // Importante: usar imgFiles (plural) y array vacío
                precio: "",
                descripcion: "",
                stock: "",
                vendedor: usuario.id,
            });
            setPreview(null);
            
            // Truco rápido para limpiar el input visual del archivo si no usas useRef
            const fileInput = document.querySelector('input[type="file"]');
            if (fileInput) fileInput.value = "";
            
        } else {
            console.error("Error al crear el producto");
        }
    } catch (err) {
        console.error("Error al enviar el producto:", err);
    }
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

        <Form.Group className="mb-4">
          <Form.Label>Imagen del producto</Form.Label>
          <Form.Control
            type="file"
            name="imagenes"
            accept="image/*"
            multiple
            onChange={handleChange}
            required
          />
        </Form.Group>

        {preview && (
          <div className="text-center mb-3 d-flex flex-wrap gap-2 justify-content-center">
            {preview.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Vista previa ${idx + 1}`}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  border: "2px solid #ddd",
                }}
              />
            ))}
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
