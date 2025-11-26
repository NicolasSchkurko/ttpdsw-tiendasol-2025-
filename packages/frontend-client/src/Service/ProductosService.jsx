import axios from "axios";
import { API_URL } from "../config";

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

const getProductsSlowly = async () => {
  try {
    const res = await axios.get(`${API_URL}/productos`);
    const data = res.data;

    const productosBasicos = data.items.map(adaptarProducto);
    const productosCompletos = await Promise.all(
      productosBasicos.map(enriquecerConVendedor)
    );

    return productosCompletos;
  } catch (error) {
    console.error("Error al cargar lista de productos:", error.message);
    return [];
  }
};

const getProductById = async (id) => {
  const res = await axios.get(`${API_URL}/productos/${id}`);
  const p = res.data;
  const prodAdaptado = adaptarProducto(p);
  return await enriquecerConVendedor(prodAdaptado);
};

const crearPedido = async (pedidoJson) => {
  try {
    const respuesta = await axios.post(`${API_URL}/pedidos`, pedidoJson, {
      headers: { "Cache-Control": "no-cache" },
    });
    return "Datos de entrega guardados correctamente.";
  } catch (error) {
    return "Hubo un error al guardar el pedido: " + error.message;
  }
};

const getProductosPorVendedor = async (vendedorId) => {
  try {
    const res = await axios.get(
      `${API_URL}/productos?vendedorId=${vendedorId}`
    );
    const data = res.data;
    const productosBasicos = data.items.map(adaptarProducto);
    const productosCompletos = await Promise.all(
      productosBasicos.map(enriquecerConVendedor)
    );
    return productosCompletos;
  } catch (error) {
    console.error("Error al cargar productos del vendedor:", error.message);
    return [];
  }
};

export { getProductsSlowly, getProductById, crearPedido, getProductosPorVendedor, updateProducto, deleteProducto };
