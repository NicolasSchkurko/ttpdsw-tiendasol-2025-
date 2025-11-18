import axios from "axios";
import productos from "../Mockdata/Productos";

const getProductsSlowly = () => new Promise((resolve) => {
    setTimeout(()=>{resolve(productos)}, 1000)
})

const getProductById = (id) => new Promise((resolve) => {
    setTimeout(()=>{
        const producto = productos.find((prod) => parseInt(prod.id) === parseInt(id))
        resolve(producto)
    }, 1000)
})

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