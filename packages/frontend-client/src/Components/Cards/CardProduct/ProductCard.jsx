import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router';
import './ProductCard.css';

function ProductCard({ item }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/productos/${item.id}`);
  };

  return (
    <Card className="product-card">
      <Card.Img
        variant="top"
        src={item.img}
        onClick={handleClick}
        className="product-image"
      />
      <Card.Body className="product-body">
        <div>
          <Card.Title className="product-title">{item.name}</Card.Title>
        </div>
        <div className="product-price-container">
          <Card.Text className="product-price">${item.precio}</Card.Text>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;