import Usuario from "./Usuario.js";
import Categoria from "./Categoria.js";
import { Producto } from "./Producto.js";
import { ItemPedido } from "./ItemPedido.js";
import { Pedido } from "./Pedido.js";
import DireccionEntrega from "./DireccionEntrega.js";


import { TipoUsuario, TipoMoneda } from "../../utils/enums.js";

const usuarioVendedor = new Usuario(
    "U1",
    "Carlos Pérez",
    "carlos@tienda.com",
    "+5491112345678",
    TipoUsuario.VENDEDOR,
    new Date("2023-01-10")
)

const usuarioComprador = new Usuario(
  "U2",
  "María Gómez",
  "maria@gmail.com",
  "+5491198765432",
  TipoUsuario.COMPRADOR,
  new Date("2023-03-21")
)

const categoriaRopa = new Categoria("Ropa")
const categoriaCalzado = new Categoria("Calzado")

const producto1 = new Producto(
    "P1",
    usuarioVendedor,
    "Zapatillas deportivas",
    "Zapatillas cómodas para correr",
    150,                        // precio unitario
    [categoriaCalzado],         // categorías
    TipoMoneda.DOLAR_USA,             // moneda
    10,                         // stock
    ["https://fotos.com/zapas.jpg"], // fotos
    true
)

const itemPedido1 = new ItemPedido(
  producto1,
  2  // cantidad
)

const direccion1 = new DireccionEntrega(
  "Av. Siempre Viva",   // calle
  "742",                // altura
  "",                   // piso
  "",                   // departamento
  "1000",               // código postal
  "Springfield",        // ciudad
  "Illinois",           // provincia
  "USA",                // país
  "-34.6037",           // lat
  "-58.3816"            // lon
)

const pedido1 = new Pedido(
    "PED1",
    usuarioComprador,
    [itemPedido1],
    TipoMoneda.DOLAR_USA,
    direccion1
)

console.log("👤 Vendedor:", usuarioVendedor.nombre)
console.log("👤 Comprador:", usuarioComprador.nombre)
console.log("📦 Producto:", producto1.titulo, " - Stock:", producto1.stock)
console.log("🛒 Item pedido:", itemPedido1.cantidad, "x", itemPedido1.producto.titulo)
console.log("🧾 Pedido total:", pedido1.total, pedido1.moneda)