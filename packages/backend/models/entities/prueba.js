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

console.log("==== 🔎 PRUEBAS DE PRODUCTO ====");

// Caso 1: Stock inicial
console.log("Caso 1 - Stock inicial esperado 5 →", producto1.stock);

// Caso 2: Disponible con 2 unidades
console.log("Caso 2 - ¿Disponible con 2? →", producto1.estaDisponible(2));

// Caso 3: Reducir stock en 2
producto1.reducirStock(2);
console.log("Caso 3 - Stock esperado 3 →", producto1.stock);

// Caso 4: Intentar reducir más del stock
try {
  producto1.reducirStock(10);
} catch (err) {
  console.log("Caso 4 - Error esperado:", err.message);
}

// Caso 5: Aumentar stock en 5
producto1.aumentarStock(5);
console.log("Caso 5 - Stock esperado 8 →", producto1.stock);

// Caso 6: Disponibilidad con cantidades específicas
console.log("Caso 6a - ¿Disponible con 8? →", producto1.estaDisponible(8));
console.log("Caso 6b - ¿Disponible con 20? →", producto1.estaDisponible(20));


console.log("==== 🔎 PRUEBAS DE ITEMPEDIDO ====");

// 1) Crear itemPedido
const itemPedido = new ItemPedido(producto1, 2);
console.log("✅ Cantidad:", itemPedido.cantidad);        // 2
console.log("✅ Precio unitario:", itemPedido.producto.precioUnitario); // 150
console.log("✅ Subtotal esperado 300:", itemPedido.subtotal()); // 150 * 2
console.log("✅ Precio total:", itemPedido.precioTotal); // 300

// 2) Verificar stock suficiente
console.log("✅ ¿Hay suficiente stock?", itemPedido.haySuficienteStock()); // true

// 3) Reducir stock en el producto y crear un itemPedido con más cantidad
producto1.reducirStock(4); // stock actual: 1
try {
  const itemPedidoExcedido = new ItemPedido(producto1, 2);
} catch (err) {
  console.log("⚠️ Error esperado por falta de stock:", err.message);
}

// 4) Chequear stock restante
console.log("📦 Stock restante del producto:", producto1.stock); // 1


console.log("==== PRUEBA DE PEDIDO ====");
console.log("👤 Vendedor:", pedido1.vendedor.nombre);
console.log("👤 Comprador:", pedido1.comprador.nombre);
console.log("📦 Producto en el pedido:", itemPedido1.producto.titulo);
console.log("🛒 Cantidad:", itemPedido1.cantidad);
console.log("🧾 Total del pedido:", pedido1.total, pedido1.moneda);
console.log("📅 Fecha de creación:", pedido1.fechaCreacion);
console.log("📌 Estado inicial:", pedido1.estadoPedido);

// ==== Cambiar estado a ENVIADO ====
pedido1.marcarComoEnviado(usuarioVendedor);
console.log("🚚 Estado después de enviar:", pedido1.estadoPedido);

// ==== Verificar stock del producto ====
console.log("📦 Stock del producto después del pedido:", producto1.stock);