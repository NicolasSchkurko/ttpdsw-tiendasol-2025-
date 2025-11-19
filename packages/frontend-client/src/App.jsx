import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home/Home';
import ProductPage from './Components/ProductPage/ProductPage';
import ProductsPage from './ProductsPage/ProductsPage';
import LoginPage from './Login/LoginPage.jsx/LoginPage';
import LoginPresentation from './Login/LogingPresetation/LoginPresetation';
import { useState } from 'react';
import Checkout from './Checkout/Checkout';
import { UserProvider } from './Context/UserContext';
import PageDesing from './PageDesing/PageDesing';
import LoginRegisterUser from './Login/LoginRegister/LoginRegisterUser';
import { CarritoProvider } from './Context/CarritoContext';
import Tienda from './Tienda/Tienda';
import Notificaciones from './Notificaciones/Notificaciones';

import 'bootstrap/dist/css/bootstrap.min.css';
import ConfigurationProfile from './Configuration/ConfigurationProfile';

import MisProductos from "./Vendedor/misProductos.jsx";

function App() {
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

  return (
    <UserProvider>
      <CarritoProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <PageDesing
                  inputValue={inputValue}
                  onInputChange={handleInputChange}
                  onSearchSubmit={handleSearchSubmit}
                  onClearSearch={handleClearSearch}
                />
              }
            >

              <Route
                index
                element={<Home/>}
              />
              <Route path="/login" element={<LoginPresentation />} />
              <Route path="/login/register" element={<LoginRegisterUser />} />
              <Route path="/bienvenida" element={<LoginPage />} />
              <Route path="productos" element={<ProductsPage appliedFilter={appliedFilter}/>} />
              <Route path="/productos/:id" element={<ProductPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path='/configuracion' element={<ConfigurationProfile />} />
              <Route path='/mi+tienda' element={<Tienda />} />
              <Route path='/notificaciones' element={<Notificaciones />} />
              <Route path='/mis-productos' element={<MisProductos />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CarritoProvider>
    </UserProvider>
  );
}

export default App;