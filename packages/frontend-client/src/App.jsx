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
  const [carrito, setCarrito] = useState([]);
  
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
        <Route path='/' element={<WelcomePage />}>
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
