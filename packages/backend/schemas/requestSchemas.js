import { z } from "zod";
import { direccionEntregaSchema, monedaSchema } from "./utilsSchemas.js";

// =================================================================
// --- Schemas para requests de pedidos ---
// =================================================================

/**
 * Schema para validar cada item dentro del DTO de creacion de pedido.
 * Contiene solo el ID del producto y la cantidad.
 */
const itemPedidoDTOSchema = z.object({
  productoId: z.string().min(1, "El ID del producto no puede estar vacio"),
  cantidad: z
    .number()
    .int()
    .positive("La cantidad debe ser un entero positivo"),
});

/**
 * Schema principal para validar el BODY de una peticion de CREACION de pedido.
 * Este es el DTO optimizado que contiene la minima informacion necesaria.
 */
export const crearPedidoSchema = z.object({
  compradorId: z.string().min(1, "El ID del comprador no puede estar vacio"),
  items: z
    .array(itemPedidoDTOSchema)
    .nonempty("Debe haber al menos un item en el pedido"),
  moneda: monedaSchema,
  direccionDeEntrega: direccionEntregaSchema,
});

/**
 * Schema principal para validar el BODY de una peticion de CANCELACION de pedido.
 */
export const cancelarPedidoSchema = z.object({
  usuarioId: z.string().min(1, "El ID del usuario no puede estar vacio"),
  motivo: z.string().optional(),
});

/**
 * Schema principal para validar el BODY de una peticion de Envio de pedido.
 */
export const enviarPedidoSchema = z.object({
  usuarioId: z.string().min(1, "El ID del usuario no puede estar vacio"),
});

// =================================================================
// --- Schemas para requests de usuarios ---
// =================================================================

/**
 * Schema para validar el BODY de una peticion de CREACION de usuario.
 */
export const crearUsuarioSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  email: z.string().email("Debe ser un email válido"),
});


// =================================================================
// --- Schemas para requests generales ---
// =================================================================
/**
 * Schema para validar IDs que vienen como parametros en la URL (ej: /pedidos/:id o /usuarios/pedidos/:id).
 */
export const idSchema = z.string().min(1, "El ID no puede estar vacío");
