import productos from "../Mockdata/Productos"; // Ruta corregida a minúsculas

const getProductsSlowly = () => new Promise((resolve) => {
    setTimeout(()=>{resolve(productos)}, 1000)
})

export default getProductsSlowly
