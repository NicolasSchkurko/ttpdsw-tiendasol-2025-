// app/providers.jsx
"use client"; // Muy importante: convierte esto en un Client Component

import { useState, createContext, useContext } from 'react';
import { UserProvider } from './Context/UserContext'; // Ajusta la ruta

// 1. Crear el Contexto del Carrito
const CarritoContext = createContext();

// 2. Crear un "hook" personalizado para usar el contexto fácilmente
export const useCarrito = () => useContext(CarritoContext);

// 3. Tu componente Providers ahora maneja y PROVEE ambos contextos
export function Providers({ children }) {
  // Lógica de estado del carrito (movida desde App.jsx)
  const [carrito, setCarrito] = useState([]);

  const actualizarNuevoCarrito = (nuevoCarrito) => {
    setCarrito(nuevoCarrito);
  }

  const actualizarCarrito = (producto) => {
    // Lógica mejorada para añadir o actualizar cantidad
    setCarrito(prevCarrito => {
      const existe = prevCarrito.find(p => p.id === producto.id);
      if (existe) {
        return prevCarrito.map(p => 
          p.id === producto.id ? { ...p, cantidad: p.cantidad + producto.cantidad } : p
        );
      }
      return [...prevCarrito, producto];
    });
  }

  const limpiarCarrito = () => {
    setCarrito([]);
  };
  
  const eliminarDelCarrito = (idProducto) => {
     setCarrito(prevCarrito => prevCarrito.filter(p => p.id !== idProducto));
  }

  // Valores que se pasarán a través del provider
  const value = {
    carrito,
    actualizarCarrito,
    actualizarNuevoCarrito,
    limpiarCarrito,
    eliminarDelCarrito
  };

  return (
    <UserProvider>
      <CarritoContext.Provider value={value}>
        {children}
      </CarritoContext.Provider>
    </UserProvider>
  );
}
