import { useState } from 'react';
import './Entrega.css';
import { useNavigate } from 'react-router-dom';
import { crearPedido } from '../Service/PedidosService'; // Asegurate de que esta función haga el POST
import { TipoUsuario } from '../utils/enums';
import AlertError from '../Components/Alerts/ErrorAlert';

export default function Entrega({ carrito, usuario, limpiarCarrito }) {
    const [mensajeError, setMensajeError] = useState('');
    const [formData, setFormData] = useState({
        calle: '',
        altura: '',
        piso: '',
        departamento: '',
        codigoPostal: '',
        ciudad: '',
        provincia: '',
        pais: '',
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!usuario || usuario.rol === TipoUsuario.INVITADO) {
            setMensajeError('Debes iniciar sesión para poder completar la entrega.');
            return;
        }

        const pedido = {
            compradorId: Number(usuario.id),
            items: carrito.map((p) => ({
                productoId: Number(p.id), //Por las dudas
                cantidad: p.cantidad,
                precioUnitario: p.precio,
                precioTotal: p.precio * p.cantidad
            })),
            total: carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0),
            moneda: "PESO_ARG",
            direccionDeEntrega: {
                calle: formData.calle,
                altura: formData.altura,
                piso: formData.piso || '',
                departamento: formData.departamento || '',
                codigoPostal: formData.codigoPostal,
                ciudad: formData.ciudad,
                provincia: formData.provincia,
                pais: formData.pais
            },
            estadoPedido: "pendiente",
            fechaCreacion: new Date()
        };

        try {
            console.log("Pedido que se envía:", JSON.stringify(pedido, null, 2));
            const respuesta = await crearPedido(pedido);
            console.log("✅ Pedido creado:", respuesta);
            alert(respuesta.message || "Pedido creado correctamente.");
            limpiarCarrito();
            navigate('/');
        } catch (error) {
            console.error('Error al crear el pedido:', error);
            setMensajeError('Ocurrió un error al guardar el pedido. Intentalo nuevamente.');
        }
    };

    return (
        <div className="entrega-container">
            <h2 className="entrega-title">Datos de Entrega</h2>

            <form className="entrega-form" onSubmit={handleSubmit}>
                {['calle', 'altura', 'piso', 'departamento', 'codigoPostal', 'ciudad', 'provincia', 'pais'].map((campo) => (
                    <div className="entrega-group" key={campo}>
                        <label htmlFor={campo}>{campo.charAt(0).toUpperCase() + campo.slice(1)}:</label>
                        <input
                            type="text"
                            id={campo}
                            name={campo}
                            value={formData[campo]}
                            onChange={handleChange}
                            required={['calle', 'altura', 'codigoPostal', 'ciudad', 'provincia', 'pais'].includes(campo)}
                        />
                    </div>
                ))}

                {mensajeError && <AlertError tipoError={mensajeError} />}

                <button type="submit" className="entrega-button">Guardar</button>
            </form>
        </div>
    );
}