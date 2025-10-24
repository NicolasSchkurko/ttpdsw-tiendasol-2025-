import "./Header.css"
import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="header-web">
            <Link to="/productos" className="logo-link">
                <img src="/images/Tienda.png" alt="logo"className="logo" />
            </Link>

            <h1>¡Bienvenido a Tienda Sol!</h1>

            <Link to="/checkout" className="cart-link">
                <img src="/images/carrito.png" alt="carrito" className="cart" />
            </Link>
        </header>
    )
}

export default Header
