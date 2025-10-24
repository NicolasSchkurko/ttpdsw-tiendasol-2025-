import productos from "../Mockdata/Productos";

const getProductsSlowly = () => new Promise((resolve) => {
    setTimeout(()=>{resolve(productos)}, 1000)
})

export default getProductsSlowly