import SearchBar from '../../Components/SearchBar/SearchBar'
import './LoginPresentation.css'
import { useNavigate } from 'react-router'

export default function LoginPresentation(){
    const navigate = useNavigate()
    
    const handleClickRegister = () =>{
        navigate(`register`)
    }
    
    return(
        <div className="login-pres-container">
            <div className="login-pres-card">
                <h2 className='login-title'>Ingrese su usuario</h2>
                <div className='login-pres-searchs'>
                    <SearchBar placeHolder="Username"></SearchBar>
                    <SearchBar placeHolder="Password"></SearchBar>
                </div>
                <p className='login-user-create' onClick={handleClickRegister}><strong>¿Crear usuario?</strong></p>
            </div>
        </div>
    )
}