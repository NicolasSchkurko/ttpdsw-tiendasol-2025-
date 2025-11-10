import Header from "../Components/Headers/Header";
import Footer from "../Components/Footers/Footer";
import { Outlet } from "react-router";
import './PageDesing.css'

export default function PageDesing({inputValue, onInputChange, onSearchSubmit, onClearSearch}){
    return(
        <div className="page-layout">
          
          <Header inputValue={inputValue}
            onInputChange={onInputChange}
            onSearchSubmit={onSearchSubmit}
            onClearSearch={onClearSearch} 
          />
          <div className="page-design">
            <img src="/images/sol_copado.png" alt="Decoración" className="fondo-sticker" />
            <Outlet />
          </div> 
          <Footer />
        </div>
        )
} 