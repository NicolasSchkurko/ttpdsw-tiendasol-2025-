import { useState } from 'react'
import './Entrega.css'
import { useNavigate } from 'react-router-dom'
import './Entrega.css'
import { crearPedido } from '../Service/ProductosService'
import { TipoUsuario } from '../utils/enums'
import AlertError from '../Components/Alerts/ErrorAlert'

export default function Entrega({carrito, usuario, limpiarCarrito}) {
    const [mensajeError, setMensajeError] = useState('')
    const [formData, setFormData] = useState({
        calle: '',
        altura: '',
        piso: '',
        departamento: '',
        codigoPostal: '',
        ciudad: '',
        provincia: '',
        pais: '',
    })

    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        switch(usuario?.rol) {
            case TipoUsuario.INVITADO:
            case undefined:
                setMensajeError('Debes iniciar sesion para poder completar la entrega.')
                return
            default:
                break
        }

        /* ====Creacion del JSON==== */

        const pedido = {
            compradorId: usuario.id || 'sin_id',
            items: carrito.map((p) => ({
                productoId: String(p.id),
                cantidad: p.cantidad,
            })),
            moneda: 'ARS',
            direccionDeEntrega: formData   
        }

        const pedidoJSON = JSON.stringify(pedido, null, 2)

        const blob = new Blob([pedidoJSON], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'pedido.json'
        link.click()
        URL.revokeObjectURL(url)

        
        crearPedido(pedido).then((respuesta) => {
            alert(respuesta)
            limpiarCarrito()
            navigate('/')
        })
        
    }

    return (
        <div className="entrega-container">
        <h2 className="entrega-title">Datos de Entrega</h2>

        <form className="entrega-form" onSubmit={handleSubmit}>
            <div className="entrega-group">
            <label htmlFor="calle">Calle:</label>
            <input type="text" id="calle" name="calle" value={formData.calle} onChange={handleChange} required />
            </div>

            <div className="entrega-group">
            <label htmlFor="altura">Altura:</label>
            <input type="text" id="altura" name="altura" value={formData.altura} onChange={handleChange} required />
            </div>

            <div className="entrega-group">
            <label htmlFor="piso">Piso:</label>
            <input type="text" id="piso" name="piso" value={formData.piso} onChange={handleChange} />
            </div>

            <div className="entrega-group">
            <label htmlFor="departamento">Departamento:</label>
            <input type="text" id="departamento" name="departamento" value={formData.departamento} onChange={handleChange} />
            </div>

            <div className="entrega-group">
            <label htmlFor="codigoPostal">Código Postal:</label>
            <input type="text" id="codigoPostal" name="codigoPostal" value={formData.codigoPostal} onChange={handleChange} required />
            </div>

            <div className="entrega-group">
            <label htmlFor="ciudad">Ciudad:</label>
            <input type="text" id="ciudad" name="ciudad" value={formData.ciudad} onChange={handleChange} required />
            </div>

            <div className="entrega-group">
            <label htmlFor="provincia">Provincia:</label>
            <input type="text" id="provincia" name="provincia" value={formData.provincia} onChange={handleChange} required />
            </div>

            <div className="entrega-group">
            <label htmlFor="pais">País:</label>
            <input type="text" id="pais" name="pais" value={formData.pais} onChange={handleChange} required />
            </div>

            {mensajeError && <AlertError tipoError={mensajeError}/>}

            <button type="submit" className="entrega-button">Guardar</button>
        </form>
        </div>
    )
}
