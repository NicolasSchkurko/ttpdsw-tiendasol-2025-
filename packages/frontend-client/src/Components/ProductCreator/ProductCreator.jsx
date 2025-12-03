import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { useUser } from "../../Context/UserContext";
import "./ProductCreator.css";
import WarningAlert from "../Alerts/WarningAlert";
import { crearProductoConImagen } from "../../Service/ProductosService"; 

export default function ProductCreator({ onCreado }) {
  const { usuario } = useUser();
  const [producto, setProducto] = useState({
    name: "",
    categoria: "",
    imgFiles: [], 
    precio: "",
    descripcion: "",
    stock: "",
    vendedor: usuario ? usuario.id : "",
  });
  const [preview, setPreview] = useState(null);
  const [mensajeWarning, setMensajeWarning] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // Estado para bloquear botón

  if (!usuario) {
    return (
      <div className="productcreator-error">
        Debes estar logueado para crear productos.
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "imagenes" && files && files.length > 0) {
      const validFiles = Array.from(files).filter(
        (file) => file.size <= 2 * 1024 * 1024
      );

      if (validFiles.length !== files.length) {
        setMensajeWarning("Una o más imágenes superan los 2MB");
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
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("titulo", producto.name);
    formData.append("categorias", JSON.stringify([producto.categoria]));
    formData.append("descripcion", producto.descripcion);
    formData.append("precioUnitario", producto.precio);
    formData.append("stock", producto.stock);
    formData.append("vendedorId", producto.vendedor);
    formData.append("moneda", "PESO_ARG"); // Asegúrate que coincida con tu backend
    formData.append("disponible", "true");

    if (producto.imgFiles) {
      producto.imgFiles.forEach((file) => {
        formData.append("imagenes", file);
      });
    }

    try {
      console.log("Enviando producto al backend...");
      await crearProductoConImagen(formData);
      console.log("Producto creado exitosamente en backend.");

      // --- AQUÍ ESTÁ LA CLAVE ---
      console.log("Intentando cerrar modal. ¿Existe onCreado?:", !!onCreado);
      
      if (onCreado && typeof onCreado === 'function') {
        onCreado(); // ESTO DEBE CERRAR EL MODAL EN EL PADRE
      } else {
        console.error("ERROR: No se recibió la función onCreado desde el padre.");
      }

      // No hace falta limpiar el formulario si el modal se va a cerrar (desmontar),
      // pero lo dejamos por si se usa fuera de un modal.
      setProducto({
        name: "",
        categoria: "",
        imgFiles: [],
        precio: "",
        descripcion: "",
        stock: "",
        vendedor: usuario.id,
      });
      setPreview(null);
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = "";

    } catch (err) {
      console.error("Falló la creación en el componente:", err);
      setMensajeWarning("Hubo un error al crear el producto. Intente nuevamente.");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Card className="productcreator-card">
      {mensajeWarning && (
        <WarningAlert
          tipoMensaje={mensajeWarning}
          onClose={() => setMensajeWarning("")}
        />
      )}

      <h3 className="productcreator-title">Crear Nuevo Producto</h3>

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
          <div className="productcreator-preview">
            {preview.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Vista previa ${idx + 1}`}
                className="productcreator-preview-img"
              />
            ))}
          </div>
        )}

        <div className="text-center">
          <Button 
            type="submit" 
            className="productcreator-button"
            disabled={isSubmitting} // Deshabilitar mientras envía
          >
            {isSubmitting ? "Creando..." : "Crear producto"}
          </Button>
        </div>
      </Form>
    </Card>
  );
}