import './LoginPresentation.css'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useUser } from '../../Context/UserContext'
import usuarios from '../../Mockdata/Usuarios.jsx'
import { TipoUsuario } from '../../utils/enums'
import { Link } from "react-router-dom";

export default function LoginPresentation(){
    const navigate = useNavigate()
    const { login } = useUser() // retorna el contexto
    
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    /*const handleClickRegister = () =>{
        navigate(`register`)
    }*/
    
    const handleLogin = (e) => {
        e.preventDefault()

        //NOTA EZE: hay que mejorar/arreglar a futuro esto

        if (username.trim() === '' || password.trim() === '') {
            alert('Por favor completá todos los campos.') // Si es que no se introduce 'nada' 
            return
        }

        const usuarioEncontrado = usuarios.find(
            (user) => user.nombre.toLowerCase() === username.toLowerCase() && user.contrasena === password
        )

        if(!usuarioEncontrado){
            alert('Usuario o contraseña incorrectos.')
            return
        }
        
        login({id: usuarioEncontrado.id, nombre: username, telefono: usuarioEncontrado.telefono, email: usuarioEncontrado.email, rol: TipoUsuario.COMPRADOR})
        navigate('/')
    }

    /*nota eze: la parte de los <label> e <input> podriamos abstraerlo de alguna forma, cre*/

    return(
        <div className="login-pres-container">
            <div className="login-pres-card">
                <h2 className='login-title'>Ingrese su usuario</h2>
        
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
                        ¿Aun no te has registrado? ¡Hazlo ahora!
                    </Link>

                    <button type="submit" className="button">
                        Entrar
                    </button>
                    </form>
            </div>
        </div>
    )
}

//<p className='login-user-create' onClick={handleClickRegister}><strong>¿Crear usuario?</strong></p> pensar como hacer para que redirija a Register + Backend