import { z } from "zod";

// =================================================================
// --- Tipos Base y Enums ---
// =================================================================

export const monedaSchema = z.enum(["DOLAR_USA", "PESO_ARG", "REALES"]);

export const estadoPedidoSchema = z.enum([
  "PENDIENTE",
  "CONFIRMADO",
  "EN_PREPARACION",
  "ENTREGADO",
  "CANCELADO",
]);

export const tipoUsuarioSchema = z.enum(["COMPRADOR", "VENDEDOR", "ADMIN"]);

// =================================================================
// --- Schemas para requests ---
// =================================================================

/**
 * Schema para validar cada item dentro del DTO de creación de pedido.
 * Contiene solo el ID del producto y la cantidad.
 */
const itemPedidoDTOSchema = z.object({
  productoId: z.string().min(1, "El ID del producto no puede estar vacío"),
  cantidad: z
    .number()
    .int()
    .positive("La cantidad debe ser un entero positivo"),
});

/**
 * Schema para validar el objeto de dirección de entrega.
 */
export const direccionEntregaSchema = z.object({
  calle: z.string(),
  altura: z.string(),
  piso: z.string().optional(),
  departamento: z.string().optional(),
  codigoPostal: z.string(),
  ciudad: z.string(),
  provincia: z.string(),
  pais: z.string(),
  lat: z.string().optional(),
  lon: z.string().optional(),
});

/**
 * Schema principal para validar el BODY de una petición de CREACIÓN de pedido.
 * Este es el DTO optimizado que contiene la mínima información necesaria.
 */
export const crearPedidoSchema = z.object({
  compradorId: z.string().min(1, "El ID del comprador no puede estar vacío"),
  items: z
    .array(itemPedidoDTOSchema)
    .nonempty("Debe haber al menos un item en el pedido"),
  moneda: monedaSchema,
  direccionDeEntrega: direccionEntregaSchema,
});

/**
 * Schema principal para validar el BODY de una petición de CANCELACIÓN de pedido.
 */
export const cancelarPedidoSchema = z.object({
  usuarioId: z.string().min(1, "El ID del usuario no puede estar vacío"),
  motivo: z.string().optional(),
});

/**
 * Schema principal para validar el BODY de una petición de Envio de pedido.
 */
export const enviarPedidoSchema = z.object({
  usuarioId: z.string().min(1, "El ID del usuario no puede estar vacío"),
});
/**
 * Schema para validar IDs que vienen como parámetros en la URL (ej: /pedidos/:id).
 */
export const idSchema = z.string().min(1, "El ID no puede estar vacío");
