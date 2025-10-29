import Header from "../Components/Headers/Header";
import Footer from "../Components/Footers/Footer";
import { Outlet } from "react-router";

export default function PageDesing({ username, inputValue, onInputChange, onSearchSubmit, onClearSearch}){
    return(
        <>
        <Header inputValue={inputValue}
          onInputChange={onInputChange}
          onSearchSubmit={onSearchSubmit}
          onClearSearch={onClearSearch} />

        <Outlet />
        
          <Footer />
        </>
        )
} 