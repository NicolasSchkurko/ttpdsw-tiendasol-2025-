import { useState } from 'react'
import './Entrega.css'
import { useNavigate } from 'react-router-dom'
import './Entrega.css'
import { useUser } from '../Context/UserContext'

export default function Entrega() {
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

    const { usuario } = useUser()
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (!usuario) {
            alert('Debés iniciar sesión para completar la entrega.')
            navigate('/login')
            return
        }
        
        alert('Datos de entrega guardados correctamente.')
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

            <button type="submit" className="entrega-button">Guardar</button>
        </form>
        </div>
    )
}
