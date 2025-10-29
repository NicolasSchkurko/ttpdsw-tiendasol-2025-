import Header from "../Components/Headers/Header";
import Footer from "../Components/Footers/Footer";
import { Outlet } from "react-router";
import './PageDesing.css'

export default function PageDesing({ username, inputValue, onInputChange, onSearchSubmit, onClearSearch}){
    return(
        <>
        <Header inputValue={inputValue}
          onInputChange={onInputChange}
          onSearchSubmit={onSearchSubmit}
          onClearSearch={onClearSearch} />
        <div className="page-design">
        <Outlet />
        </div> 
          <Footer />
        </>
        )
} 