import './LoginPage.css'
import { useNavigate } from 'react-router'

export default function LoginPage()
{
    const navigate = useNavigate()

    const handleClick = () =>{
        navigate(`/productos`)
    }

    return(
        <div className='login-page-container'>
            <div className='login-page-card'>
                <h2 className='login-welcome'>Bienvenido a Tienda</h2>
                <img src='/images/Tienda.png' alt='Tienda' className='login-image'></img>
                <div className='login-buttons'>
                    <button className='login-button primary'>Iniciar Sesión</button>
                    <button className='login-button secundary' onClick={handleClick}>Iniciar como Invitado</button>
                </div>
            </div>
        </div>
    )
} 