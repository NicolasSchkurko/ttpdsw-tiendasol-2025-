import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Home/Home';
import ProductPage from './Components/ProductPage/ProductPage';
import LoginPage from './Login/LoginPage.jsx/LoginPage';
import LoginPresentation from './Login/LogingPresetation/LoginPresetation';
import LoginRegister from './Login/LoginRegister/LoginRegister';
import { useState } from 'react';
import Checkout from './Checkout/Checkout';
import { UserProvider } from './Context/UserContext';
import Header from './Components/Headers/Header';
import Footer from './Components/Footers/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [usuario, setUsuario] = useState(null);

  const [carrito, setCarrito] = useState([]);
  
  // 1. ESTADOS DE BÚSQUEDA SEPARADOS
  const [inputValue, setInputValue] = useState(''); // Lo que está en la caja de texto
  const [appliedFilter, setAppliedFilter] = useState(''); // Lo que se buscó con "Enter"

  // 2. MANEJADORES
  // Este actualiza la caja de texto mientras escribes
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Este se activa con "Enter" y fija el filtro
  const handleSearchSubmit = () => {
    setAppliedFilter(inputValue);
  };

  const handleClearSearch = () => {
    setInputValue('');
    setAppliedFilter('');
  };

  // ... (lógica del carrito sin cambios)
  const actualizarNuevoCarrito = (nuevoCarrito) =>{
    setCarrito(nuevoCarrito)
  }
  const actualizarCarrito = (producto) =>{
    setCarrito([...carrito, producto])
  }
  const limpiarCarrito = () => {
    setCarrito([]);
  };

  return (
    <UserProvider>
      <BrowserRouter>
      <Header
          inputValue={inputValue}
          onInputChange={handleInputChange}
          onSearchSubmit={handleSearchSubmit}
          onClearSearch={handleClearSearch}
        />
      <Routes>
        <Route
    path="/"
    element={
      <Home
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onSearchSubmit={handleSearchSubmit}
        appliedFilter={appliedFilter}
      />
    }
  />
  <Route path="/login" element={<LoginPresentation />} />
  <Route path="/login/register" element={<LoginRegister />} />
  <Route path="/bienvenida" element={<LoginPage />} />
  <Route
    path="/productos/:id"
    element={<ProductPage carrito={carrito} actualizarCarrito={actualizarCarrito} />}
  />
  <Route
    path="/checkout"
    element={
      <Checkout
        carrito={carrito}
        limpiarCarrito={limpiarCarrito}
        actualizarCarrito={actualizarNuevoCarrito}
      />
    }
  />
      </Routes>
      <Footer />
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;