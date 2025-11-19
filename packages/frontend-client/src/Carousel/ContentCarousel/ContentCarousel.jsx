import Carousel from "react-bootstrap/Carousel";
import "./ContentCarousel.css";
import { SlControlPlay } from "react-icons/sl";

function ContentCarousel() {
  return (
    <div className="carousel-wrapper">
      <Carousel
        controls={true}
        indicators={false}
        interval={5000}
        pause="hover"
        fade={false}
        prevIcon={
          <SlControlPlay
            className="custom-prev-icon"
            style={{ transform: "rotate(180deg)" }}
          />
        }
        nextIcon={<SlControlPlay className="custom-next-icon" />}
      >
        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              src="/images/sol publi.png"
              alt="Entrega de Paquete"
              className="carousel-image"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              src="/images/FunkyImages/FunkyVibes2.jpg"
              alt="Compra desde el celular"
              className="carousel-image"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              src="/images/FunkyImages/FunkyVibes3.jpg"
              alt="Compra desde el celular"
              className="carousel-image"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              src="/images/FunkyImages/FunkyVibes4.jpg"
              alt="Compra desde el celular"
              className="carousel-image"
            />
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default ContentCarousel;
