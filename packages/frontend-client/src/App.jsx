import { BrowserRouter, Routes, Route} from 'react-router-dom';
import WelcomePage from './Desing/WelcomePage';
import Home from './Home/Home';
import ProductPage from './Components/ProductPage/ProductPage';
import LoginPage from './Login/LoginPage.jsx/LoginPage';
import LoginPresentation from './Login/LogingPresetation/LoginPresetation';
import LoginRegister from './Login/LoginRegister/LoginRegister';
import { useState } from 'react';
import Checkout from './Checkout/Checkout';
import { UserProvider } from './Context/UserContext';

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
      <Routes>
        {/* 3. PASAMOS LAS PROPS NUEVAS A WELCOMEPAGE */}
        <Route 
          path='/' 
          element={
            <WelcomePage 
              inputValue={inputValue}
              onInputChange={handleInputChange}
              onSearchSubmit={handleSearchSubmit}
              appliedFilter={appliedFilter} // Pasamos el filtro aplicado
              usuario={usuario}
            />
          }
        >
          <Route index element={<LoginPage/>}/>
          <Route path='login' element={<LoginPresentation/>}/>
          <Route path='login/register' element={<LoginRegister/>}/>
          
          <Route path='productos' element={<Home/>} />
          
          <Route path='productos/:id' element={<ProductPage carrito={carrito} actualizarCarrito={actualizarCarrito}/>} />
          <Route path='checkout' element={<Checkout carrito={carrito} limpiarCarrito={limpiarCarrito} actualizarCarrito={actualizarNuevoCarrito}/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;