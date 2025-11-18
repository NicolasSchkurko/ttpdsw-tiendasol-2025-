import axios from "axios";
import productos from "../Mockdata/Productos";

const getProductsSlowly = async () => {
    try {
        const res = await axios.get("http://localhost:3000/api/productos");
        const data = res.data;

        const productosAdaptados = data.items.map((p) => {
            let imagen = "https://placehold.co/150x150?text=Sin+imagen";

const crearPedido = async (pedidoJson) => {
    try{
        const respuesta = await axios.post('http://localhost:3000/api/pedidos', pedidoJson, {headers:{'Cacche-Control':'no-cache'}})
        return 'Datos de entrega guardados correctamente.'
    }catch(error){
        return 'Hubo un error al guardar el pedido: ' + error.message
    }    
}
// Obtener productos por vendedor usando mockdata
const getProductosPorVendedor = (vendedorId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const productosVendedor = productos.filter(
                (prod) => String(prod.vendedorId) === String(vendedorId)
            );
            resolve(productosVendedor);
        }, 1000);
    })
}

export { getProductsSlowly, crearPedido, getProductById, getProductosPorVendedor };


            const foto = p.fotos?.[0];
            const base64 = foto?.datos;

            if (foto?.tipoMime && base64) {
                imagen = `data:${foto.tipoMime};base64,${base64}`;
            }

            return {
                id: p.id,
                name: p.titulo,
                precio: p.precioUnitario,
                img: imagen,
            };
        });

        return productosAdaptados;
    } catch (error) {
        console.error("Error al obtener productos del backend:", error.message);
        return productos;
    }
};

const getProductById = async (id) => {
  try {
    const res = await axios.get(`http://localhost:3000/api/productos/${id}`);
    const p = res.data;

    let imagen = "https://placehold.co/150x150?text=Sin+imagen";

    const foto = p.fotos?.[0];
    const base64 = foto?.datos;

    if (foto?.tipoMime && base64) {
      imagen = `data:${foto.tipoMime};base64,${base64}`;
    }

    return {
      id: p.id,
      name: p.titulo,
      precio: p.precioUnitario,
      img: imagen,
      descripcion: p.descripcion,
      stock: p.stock,
      categorias: p.categorias,
      moneda: p.moneda,
      disponible: p.disponible,
      vendedor: p.vendedor,
    };
  } catch (error) {
    console.error("Error al obtener producto por ID:", error.message);
    return null;
  }
};

export { getProductsSlowly, getProductById };
