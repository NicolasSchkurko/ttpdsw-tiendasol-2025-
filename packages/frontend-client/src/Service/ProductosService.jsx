import axios from "axios";
import { API_URL } from "../config";

const crearProductoConImagen = async (formData) => {
  try {
    const response = await axios.post(`${API_URL}/productos/con-imagenes`, formData);
    return response.data;
  } catch (error) {
    console.error("Error al crear producto con imagen:", error);
    throw error;
  }
};

const obtenerDatosVendedor = async (id) => {
  if (!id) return null;
  try {
    const res = await axios.get(`${API_URL}/usuarios/${id}`);
    return res.data;
  } catch (error) {
    console.warn(`No se pudo obtener info del vendedor ${id}`, error.message);
    return null;
  }
};

const adaptarProducto = (p) => {
  let imagenes = [];

  if (p.fotos && p.fotos.length > 0) {
    imagenes = p.fotos.map(foto => {
      if (foto?.tipoMime && foto?.datos) {
        return `data:${foto.tipoMime};base64,${foto.datos}`;
      }
      return "https://placehold.co/150x150?text=Sin+imagen";
    });
  } else {
    imagenes = ["https://placehold.co/150x150?text=Sin+imagen"];
  }

  return {
    id: p.id,
    name: p.titulo,
    descripcion: p.descripcion || "Sin descripción",
    precio: p.precioUnitario,
    moneda: p.moneda,
    stock: p.stock,
    img: imagenes[0],
    imagenes,
    disponible: p.disponible,
    categorias: p.categorias || [],
    categoria: p.categorias?.[0] || "Varios",
    vendedor: "Desconocido",
    vendedorId: p.vendedor,
  };
};

const enriquecerConVendedor = async (prod) => {
  if (prod.vendedorId && prod.vendedor === "Desconocido") {
    const vendedorData = await obtenerDatosVendedor(prod.vendedorId);
    if (vendedorData) {
      prod.vendedor = vendedorData.nombre || vendedorData.email;
    }
  }
  return prod;
};

const updateProducto = async (id, cambios) => {
  try {
    const res = await axios.put(`${API_URL}/productos/${id}`, cambios);
    return res.data;
  } catch (error) {
    throw new Error("No se pudo actualizar el producto: " + error.message);
  }
};

const deleteProducto = async (id) => {
  try {
    await axios.delete(`${API_URL}/productos/${id}`);
    return true;
  } catch (error) {
    throw new Error("No se pudo eliminar el producto: " + error.message);
  }
};

const getProductsSlowly = async (page = 1, limit = 10, filters = {}) => {
  try {
    const params = {
      pagina: page,
      limite: limit,
      ...filters, 
    };

    const res = await axios.get(`${API_URL}/productos`, { params });
    const data = res.data;

    const productosBasicos = data.items.map(adaptarProducto);
    
    const productosCompletos = await Promise.all(
      productosBasicos.map(enriquecerConVendedor)
    );

    return {
      items: productosCompletos,
      paginacion: data.paginacion,
      total: data.paginacion?.total || 0,
    };
  } catch (error) {
    console.error("Error al cargar lista de productos:", error.message);
    return { items: [], paginacion: null, total: 0 };
  }
};

const getProductById = async (id) => {
  const res = await axios.get(`${API_URL}/productos/${id}`);
  const p = res.data;
  const prodAdaptado = adaptarProducto(p);
  return await enriquecerConVendedor(prodAdaptado);
};

// --- MODIFICADO: AHORA SOPORTA PAGINACIÓN ---
const getProductosPorVendedor = async (vendedorId, page = 1, limit = 8) => {
  try {
    // Reutilizamos el endpoint principal pero filtrando por vendedor
    const params = {
        vendedor: vendedorId,
        pagina: page,
        limite: limit
    };

    const res = await axios.get(`${API_URL}/productos`, { params });
    const data = res.data;

    const productosBasicos = data.items.map(adaptarProducto);
    
    const productosCompletos = await Promise.all(
      productosBasicos.map(enriquecerConVendedor)
    );

    // Devolvemos la misma estructura que getProductsSlowly
    return {
        items: productosCompletos,
        paginacion: data.paginacion,
        total: data.paginacion?.total || 0,
    };

  } catch (error) {
    console.error("Error al cargar productos del vendedor:", error.message);
    // Devolver estructura vacía segura
    return { items: [], paginacion: null, total: 0 };
  }
};

const getCategorias = async () => {
  try {
    const res = await axios.get(`${API_URL}/productos/categorias`);
    return res.data; 
  } catch (error) {
    console.error("Error al cargar categorías:", error);
    return [];
  }
};

const obtenerRangoPrecios = async () => {
  try {
    const res = await axios.get(`${API_URL}/productos/precios/rango`);
    return res.data;
  } catch (error) {
    console.error("Error al cargar rango de precios:", error);
    return { min: 0, max: 0 };
  }
};

export { getProductsSlowly, getProductById, getProductosPorVendedor, updateProducto, deleteProducto, crearProductoConImagen,getCategorias,obtenerRangoPrecios };