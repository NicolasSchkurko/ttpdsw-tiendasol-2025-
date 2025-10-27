import './Footer.css'

const Footer = () => {
    return (
        <footer className='footer-model'>
            <div className='footer-content'>
                <div className='footer-info'>
                    <h2>Tienda Sol</h2>
                    <p>El mejor precio para las mejores marcas.</p>
                </div>
                <div className="footer-copyright">
                    <p>© {new Date().getFullYear()} Tienda Sol. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer