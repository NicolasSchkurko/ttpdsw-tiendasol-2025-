import './LoginPresentation.css'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useUser } from '../../Context/UserContext'
import { TipoUsuario } from '../../utils/enums'
import { Link } from "react-router-dom"
import { verificarUsuario } from '../../Service/UsuarioService.jsx'
import Spinner from 'react-bootstrap/Spinner'

export default function LoginPresentation() {
    const navigate = useNavigate()
    const { login } = useUser()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()

        if (username.trim() === '' || password.trim() === '') {
            alert('Por favor completá todos los campos.')
            return
        }

        setLoading(true)

        try {
            const usuarioEncontrado = await verificarUsuario(username, password)

            if (!usuarioEncontrado) {
                alert('Usuario o contraseña incorrectos.')
                setLoading(false)
                return
            }

            login({
                id: usuarioEncontrado.id,
                nombre: usuarioEncontrado.nombre,
                telefono: usuarioEncontrado.telefono,
                email: usuarioEncontrado.email,
                rol: usuarioEncontrado.tipo|| TipoUsuario.COMPRADOR
            })

            navigate('/')
        } catch (error) {
            console.error("Error en el login:", error)
            alert("Hubo un problema con el servidor. Intentalo más tarde.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-pres-container">
            <div className="login-pres-card">
                <h2 className='login-title'>Ingrese su usuario</h2>

                {loading ? (
                    // 🌀 SPINNER reemplaza el formulario
                    <div className="spinner-fullscreen">
                        <Spinner animation="border" variant="warning" role="status" />
                        <p className="loading-text">Verificando credenciales...</p>
                    </div>
                ) : (
                    <form className="login-form" onSubmit={handleLogin}>
                        <div className="form-group">
                            <label htmlFor="username">Usuario:</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Ingresá tu usuario"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Contraseña:</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Ingresá tu contraseña"
                            />
                        </div>

                        <Link to="/login/register" className="text-button">
                            ¿Aún no te has registrado? ¡Hazlo ahora!
                        </Link>

                        <button type="submit" className="button">
                            Entrar
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}
