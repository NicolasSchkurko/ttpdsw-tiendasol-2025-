import Usuario from "./Usuario.js";
import Categoria from "./Categoria.js";
import { Producto } from "./Producto.js";
import { ItemPedido } from "./ItemPedido.js";
import { Pedido } from "./Pedido.js";
import DireccionEntrega from "./DireccionEntrega.js";
import { TipoUsuario, TipoMoneda } from "../../utils/enums.js";

// ==== Crear usuarios ====
const usuarioVendedor = new Usuario(
    "U1",
    "Carlos Pérez",
    "carlos@tienda.com",
    "+5491112345678",
    TipoUsuario.VENDEDOR,
    new Date("2023-01-10")
);

const usuarioComprador = new Usuario(
  "U2",
  "María Gómez",
  "maria@gmail.com",
  "+5491198765432",
  TipoUsuario.COMPRADOR,
  new Date("2023-03-21")
);

// ==== Crear categorías ====
const categoriaRopa = new Categoria("Ropa");
const categoriaCalzado = new Categoria("Calzado");

// ==== Crear producto ====
const producto1 = new Producto(
    "P1",
    usuarioVendedor,
    "Zapatillas deportivas",
    "Zapatillas cómodas para correr",
    150,                        // precio unitario
    [categoriaCalzado],         // categorías
    TipoMoneda.DOLAR_USA,       // moneda
    10,                         // stock inicial
    ["https://fotos.com/zapas.jpg"], // fotos
    true
);

// ==== Pruebas de Producto ====
console.log("==== 🔎 PRUEBAS DE PRODUCTO ====");
console.log("Stock inicial esperado 10 →", producto1.stock);
console.log("Disponible con 2 unidades →", producto1.estaDisponible(2));

producto1.reducirStock(2);
console.log("Stock después de reducir 2 →", producto1.stock);

try {
  producto1.reducirStock(20); // Excede stock
} catch (err) {
  console.log("Error esperado al exceder stock →", err.message);
}

producto1.aumentarStock(5);
console.log("Stock después de aumentar 5 →", producto1.stock);
console.log("Disponible con 8 →", producto1.estaDisponible(8));
console.log("Disponible con 20 →", producto1.estaDisponible(20));

// ==== Crear ItemPedido ====
console.log("==== 🔎 PRUEBAS DE ITEMPEDIDO ====");
const itemPedido1 = new ItemPedido(producto1, 2);
console.log("Cantidad:", itemPedido1.cantidad);
console.log("Precio unitario:", itemPedido1.producto.precioUnitario);
console.log("Subtotal esperado 300:", itemPedido1.subtotal());
console.log("Precio total:", itemPedido1.precioTotal);
console.log("Hay suficiente stock?", itemPedido1.haySuficienteStock());

producto1.reducirStock(7); // Stock actual: 6 - 7 → queda 1
try {
  const itemPedidoExcedido = new ItemPedido(producto1, 2);
} catch (err) {
  console.log("Error esperado por falta de stock:", err.message);
}
console.log("Stock restante del producto:", producto1.stock); // 1

// ==== Crear Dirección de Entrega ====
const direccion1 = new DireccionEntrega(
  "Av. Siempre Viva",
  "742",
  "",
  "",
  "1000",
  "Springfield",
  "Illinois",
  "USA",
  "-34.6037",
  "-58.3816"
);

// ==== Crear Pedido ====
console.log("==== 🔎 PRUEBA DE PEDIDO ====");
const pedido1 = new Pedido(
    "PED1",
    usuarioComprador,
    [itemPedido1],
    TipoMoneda.DOLAR_USA,
    direccion1
);

console.log("Vendedor:", pedido1.vendedor.nombre);
console.log("Comprador:", pedido1.comprador.nombre);
console.log("Producto en el pedido:", itemPedido1.producto.titulo);
console.log("Cantidad:", itemPedido1.cantidad);
console.log("Total del pedido:", pedido1.total, pedido1.moneda);
console.log("Fecha de creación:", pedido1.fechaCreacion);
console.log("Estado inicial:", pedido1.estadoPedido);

// ==== Cambiar estado a ENVIADO ====
pedido1.marcarComoEnviado(usuarioVendedor);
console.log("Estado después de enviar:", pedido1.estadoPedido);
console.log("Stock del producto después del pedido:", producto1.stock);
