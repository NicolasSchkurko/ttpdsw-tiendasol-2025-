import './LoginPage.css'
import { useNavigate } from 'react-router'
import { useUser } from '../../Context/UserContext'
import { TipoUsuario } from '../../utils/enums'

export default function LoginPage()
{
    const navigate = useNavigate()

    const { login } = useUser() //return del contexto

    const handleClickLogin = () =>{
        navigate(`/login`)
    }

    const handleClickProd = () =>{
        login({nombre: 'Invitado', rol: TipoUsuario.INVITADO}) 
        navigate(`/productos`)
    }

    return(
        <div className='login-page-container'>
            <div className='login-page-card'>
                <h2 className='login-welcome'>Bienvenido a Tienda Sol</h2>
                <img src='/images/Tienda.png' alt='Tienda' className='login-image'></img>
                <div className='login-buttons'>
                    <button className='login-button primary' onClick={handleClickLogin}>Iniciar Sesión</button>
                    <button className='login-button secundary' onClick={handleClickProd}>Iniciar como Invitado</button>
                </div>
            </div>
        </div>
    )
} 