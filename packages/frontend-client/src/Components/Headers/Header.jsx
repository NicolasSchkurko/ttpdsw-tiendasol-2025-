import "./Header.css"

const Header = (props) => {
    return (
        <header className="header-web">
            {props.username} ¡Bienvenido a CompumundoHiperMegaRed!
        </header>
    )
}

export default Header
