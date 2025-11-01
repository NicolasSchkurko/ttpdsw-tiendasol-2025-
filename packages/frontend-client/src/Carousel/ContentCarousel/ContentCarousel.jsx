import Carousel from 'react-bootstrap/Carousel';
import './ContentCarousel.css'; // 👈 archivo CSS separado

function ContentCarousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <div className="carousel-image-container">
          <img src="/images/EntregaPaquete.jpg" alt="Entrega de Paquete" className="carousel-image" />
        </div>
        <Carousel.Caption>
          <h3>Compra desde tu Dispositivo</h3>
          <p>Accede a nuestra tienda desde tu celular o tablet y disfruta de la mejor experiencia de compra.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <div className="carousel-image-container">
          <img src="/images/CompraCelular.jpg" alt="Compra desde el celular" className="carousel-image" />
        </div>
        <Carousel.Caption>
          <h3>Compra desde tu Dispositivo</h3>
          <p>Accede a nuestra tienda desde tu celular o tablet y disfruta de la mejor experiencia de compra.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <div className="carousel-image-container">
          <img src="/images/CompraDigital.jpg" alt="Compra de forma Digital" className="carousel-image" />
        </div>
        <Carousel.Caption>
          <h3>Pagos y Compras Digitales</h3>
          <p>Paga de forma segura y rápida con métodos digitales confiables, sin complicaciones.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ContentCarousel;
