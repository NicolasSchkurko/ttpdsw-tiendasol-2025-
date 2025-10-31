import Carousel from 'react-bootstrap/Carousel';
import './ContentCarousel.css'; // 👈 archivo CSS separado

function ContentCarousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <div className="carousel-image-container">
          <img src="/images/sol.png" alt="Sol" className="carousel-image" />
        </div>
        <Carousel.Caption>
          <h3>Primera imagen</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <div className="carousel-image-container">
          <img src="/images/carrito.png" alt="Carrito" className="carousel-image" />
        </div>
        <Carousel.Caption>
          <h3>Segunda imagen</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ContentCarousel;
