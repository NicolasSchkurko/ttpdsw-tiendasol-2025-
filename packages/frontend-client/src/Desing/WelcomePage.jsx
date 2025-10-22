import Footer from "../Components/Footers/Footer"
import { Outlet } from "react-router"
import Header from "../Components/Headers/Header"

const WelcomePage = () => {
    return (
        <>  
            <Header username="USUARIO" ></Header>
            
            <Outlet /> 

            <Footer></Footer>
        </>
    )
}
// OUTLET indica renderizar todo aquella etiqueta en medio de Header y Footer
export default WelcomePage