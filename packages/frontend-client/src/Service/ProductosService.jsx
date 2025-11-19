import axios from "axios";
import productos from "../Mockdata/Productos";

// Actualizar producto (precio, stock)
const updateProducto = async (id, cambios) => {
    try {
        const res = await axios.put(`http://localhost:3000/api/productos/${id}`, cambios);
        return res.data;
    } catch (error) {
        throw new Error('No se pudo actualizar el producto: ' + error.message);
    }

};

// Eliminar producto
const deleteProducto = async (id) => {
    try {
        await axios.delete(`http://localhost:3000/api/productos/${id}`);
        return true;
    } catch (error) {
        throw new Error('No se pudo eliminar el producto: ' + error.message);
    }
};

const getProductsSlowly = async () => {
    try {
        const res = await axios.get("http://localhost:3000/api/productos");
        const data = res.data;

        const productosAdaptados = data.items.map((p) => {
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
                stock: p.stock,
                vendedorId: p.vendedorId 
            };
        });

        return productosAdaptados;
    } catch (error) {
        console.error("API caída o error de red. Usando Mock Data.", error.message);
        return new Promise((resolve) => {
            setTimeout(() => resolve(productos), 1000);
        });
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
        console.error(`Error al obtener producto ${id}. Usando Mock.`, error.message);
        return new Promise((resolve) => {
            setTimeout(() => {
                const producto = productos.find((prod) => String(prod.id) === String(id));
                resolve(producto);
            }, 1000);
        });
    }
};

// 3. Crear Pedido
const crearPedido = async (pedidoJson) => {
    try {
        const respuesta = await axios.post('http://localhost:3000/api/pedidos', pedidoJson, {
            headers: { 'Cache-Control': 'no-cache' }
        });
        return 'Datos de entrega guardados correctamente.';
    } catch (error) {
        return 'Hubo un error al guardar el pedido: ' + error.message;
    }
};


const getProductosPorVendedor = async (vendedorId) => {
    try {
        const res = await axios.get(`http://localhost:3000/api/productos?vendedorId=${vendedorId}`);
        const data = res.data;
        const productosAdaptados = data.items.map((p) => {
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
                stock: p.stock,
                vendedorId: p.vendedorId 
            };
        });
        return productosAdaptados;
    } catch (error) {
        console.error("API caída o error de red. Usando Mock Data.", error.message);
        return new Promise((resolve) => {
            setTimeout(() => {
                const productosVendedor = productos.filter(
                    (prod) => String(prod.vendedorId) === String(vendedorId)
                );
                resolve(productosVendedor);
            }, 1000);
        });
    }
};


export { getProductsSlowly, getProductById, crearPedido, getProductosPorVendedor, updateProducto, deleteProducto };