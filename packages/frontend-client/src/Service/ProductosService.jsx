import axios from "axios";

// --- HELPER: Obtener datos del vendedor desde la API de Usuarios ---
const obtenerDatosVendedor = async (id) => {
  if (!id) return null;
  try {
    const res = await axios.get(`http://localhost:3000/api/usuarios/${id}`);
    return res.data;
  } catch (error) {
    console.warn(`No se pudo obtener info del vendedor ${id}`, error.message);
    return null;
  }
};

// --- HELPER: Adaptador Base (Normaliza la estructura) ---
const adaptarProducto = (p) => {
  let imagen = "https://placehold.co/150x150?text=Sin+imagen";

  const foto = p.fotos?.[0];
  const base64 = foto?.datos;
  const url = foto?.url;

  if (foto?.tipoMime && base64) {
    imagen = `data:${foto.tipoMime};base64,${base64}`;
  } else if (url) {
    imagen = url;
  } else if (typeof p.fotos?.[0] === "string") {
    imagen = p.fotos[0];
  }

  const isVendedorObject =
    typeof p.vendedor === "object" && p.vendedor !== null;
  const vendedorId = isVendedorObject
    ? p.vendedor.id
    : p.vendedorId || p.vendedor;

  // Si es objeto, usamos el nombre. Si es ID, ponemos "Desconocido" para buscarlo dsp.
  const nombreVendedor = isVendedorObject
    ? p.vendedor.nombre || p.vendedor.email
    : "Desconocido";

  return {
    id: p.id,
    name: p.titulo,
    descripcion: p.descripcion || "Sin descripción",
    precio: p.precioUnitario,
    moneda: p.moneda,
    stock: p.stock,
    img: imagen,
    disponible: p.disponible,
    categorias: p.categorias || [],
    categoria: p.categorias?.[0] || "Varios",
    vendedor: nombreVendedor,
    vendedorId: vendedorId,
  };
};

// --- HELPER: Enriquecedor ---
const enriquecerConVendedor = async (prod) => {
  // Solo buscamos si tenemos ID pero no tenemos Nombre
  if (prod.vendedorId && prod.vendedor === "Desconocido") {
    const vendedorData = await obtenerDatosVendedor(prod.vendedorId);
    if (vendedorData) {
      prod.vendedor = vendedorData.nombre || vendedorData.email;
    }
  }
  return prod;
};

// --- FUNCIONES PRINCIPALES ---

// 1. Actualizar producto (precio, stock)
const updateProducto = async (id, cambios) => {
    try {
        const res = await axios.put(`http://localhost:3000/api/productos/${id}`, cambios);
        return res.data;
    } catch (error) {
        throw new Error('No se pudo actualizar el producto: ' + error.message);
    }
};

// 2. Eliminar producto
const deleteProducto = async (id) => {
    try {
        await axios.delete(`http://localhost:3000/api/productos/${id}`);
        return true;
    } catch (error) {
        throw new Error('No se pudo eliminar el producto: ' + error.message);
    }
};

// 3. GET ALL
const getProductsSlowly = async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/productos");
    const data = res.data;

    const productosBasicos = data.items.map(adaptarProducto);
    const productosCompletos = await Promise.all(
      productosBasicos.map(enriquecerConVendedor),
    );

    return productosCompletos;
  } catch (error) {
    console.error("Error al cargar lista de productos:", error.message);
    return [];
  }
};

// 4. GET BY ID
const getProductById = async (id) => {
  const res = await axios.get(`http://localhost:3000/api/productos/${id}`);
  const p = res.data;
  const prodAdaptado = adaptarProducto(p);
  return await enriquecerConVendedor(prodAdaptado);
};

// 5. Crear Pedido
const crearPedido = async (pedidoJson) => {
  try {
    const respuesta = await axios.post(
      "http://localhost:3000/api/pedidos",
      pedidoJson,
      {
        headers: { "Cache-Control": "no-cache" },
      },
    );
    return "Datos de entrega guardados correctamente.";
  } catch (error) {
    return "Hubo un error al guardar el pedido: " + error.message;
  }
};

// 6. Productos por Vendedor
const getProductosPorVendedor = async (vendedorId) => {
  try {
    const res = await axios.get(
      `http://localhost:3000/api/productos?vendedorId=${vendedorId}`,
    );
    const data = res.data;
    const productosBasicos = data.items.map(adaptarProducto);
    const productosCompletos = await Promise.all(
      productosBasicos.map(enriquecerConVendedor),
    );
    return productosCompletos;
  } catch (error) {
    console.error("Error al cargar productos del vendedor:", error.message);
    return [];
  }
};


export { getProductsSlowly, getProductById, crearPedido, getProductosPorVendedor, updateProducto, deleteProducto };