import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import ProductPage from "./Components/ProductPage/ProductPage";
import ProductsPage from "./ProductsPage/ProductsPage";
import LoginPresentation from "./Login/LogingPresetation/LoginPresetation";
import { useState } from "react";
import Checkout from "./Checkout/Checkout";
import { UserProvider } from "./Context/UserContext";
import PageDesing from "./PageDesing/PageDesing";
import LoginRegisterUser from "./Login/LoginRegister/LoginRegisterUser";
import { CarritoProvider } from "./Context/CarritoContext";
import Tienda from "./Tienda/Tienda";
import Notificaciones from "./Notificaciones/Notificaciones";

import "bootstrap/dist/css/bootstrap.min.css";
import ConfigurationProfile from "./Configuration/ConfigurationProfile";

import AboutUs from "./AboutUs/AboutUs";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [appliedFilter, setAppliedFilter] = useState("");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearchSubmit = () => {
    setAppliedFilter(inputValue);
  };

  const handleClearSearch = () => {
    setInputValue("");
    setAppliedFilter("");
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
              <Route index element={<Home />} />
              <Route path="/login" element={<LoginPresentation />} />
              <Route path="/login/register" element={<LoginRegisterUser />} />

              <Route path="/productos" element={<ProductsPage appliedFilter={appliedFilter} />} />
              <Route path="/productos/:id" element={<ProductPage />} />
              
              <Route path="/about" element={<AboutUs />} />

              <Route path="/checkout" element={<Checkout />} />
              <Route path="/configuracion" element={<ConfigurationProfile />} />
              <Route path="/mi+tienda" element={<Tienda />} />
              <Route path="/notificaciones" element={<Notificaciones />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CarritoProvider>
    </UserProvider>
  );
}

export default App;
