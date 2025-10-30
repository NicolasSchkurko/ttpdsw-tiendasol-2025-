import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router';

function ProductCard({item}) {

  const navigate = useNavigate()

  const handleClick = () =>{
    navigate(`/productos/${item.id}`)
  }

  return (
    <Card style={{ width: '18rem', cursor:'pointer'}}>
      <Card.Img variant="top" src={item.img} onClick={handleClick} style={{height:'18rem', maxWidth:'18rem'}}/>
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>
          {item.precio}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;