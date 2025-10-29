import Footer from "../Components/Footers/Footer"
import { Outlet } from "react-router"
import Header from "../Components/Headers/Header"
import './WelcomePage.css'

// 1. ACEPTAMOS TODAS LAS PROPS NUEVAS
const WelcomePage = ({ inputValue, onInputChange, onSearchSubmit, appliedFilter }) => {
    return (
        <>  
            {/* 2. PASAMOS LAS PROPS DE INPUT/SUBMIT AL HEADER */}
            <Header 
                username="USUARIO" 
                inputValue={inputValue} 
                onInputChange={onInputChange}
                onSearchSubmit={onSearchSubmit}
            />

            <div className="espaciado">
                {/* 3. PASAMOS EL FILTRO APLICADO AL OUTLET (PARA HOME) */}
                <Outlet context={{ appliedFilter }} /> 
            </div>
            <Footer></Footer>
        </>
    )
}

export default WelcomePage