import { z } from "zod";
import { monedaSchema } from "./../schemas/utilsSchemas.js";

// =================================================================
// --- Schemas para requests generales ---
// =================================================================

/**
 * Schema para validar IDs que vienen como parámetros en la URL.
 */
export const idSchema = z.object({
  id: z.string().min(1, "El ID no puede estar vacío"),
});

// =================================================================
// --- Schemas para requests de Usuario ---
// =================================================================

export const loginUsuarioSchema = z.object({
  email: z.string().email("El formato del email no es válido."),
  password: z.string().min(1, "La contraseña no puede estar vacía."),
});

export const crearUsuarioSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido."),
  password: z.string().min(7, "La contraseña necesita al menos 7 caracteres"),
  email: z.email("El formato del email no es válido."),
  telefono: z.string().min(1, "El teléfono es requerido."),
  tipo: z.enum(
    ["comprador", "vendedor", "admin"],
    "El tipo debe ser 'comprador' o 'vendedor'.",
  ),
});

// =================================================================
// --- Schemas para requests de Producto ---
// =================================================================

export const crearProductoSchema = z.object({
  vendedorId: z
    .number()
    .int()
    .positive("El vendedorId debe ser un número positivo."),
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres."),
  descripcion: z.string().optional(),
  precioUnitario: z.number().positive("El precio debe ser un número positivo."),
  moneda: z.string().default("ARS"),
  categorias: z.array(z.string()).optional(),
  stock: z.number().int().min(0, "El stock no puede ser negativo."),
  fotos: z.array(z.string()).optional(),
  disponible: z.boolean().default(true),
});

// =================================================================
// --- Schemas para requests de Pedido ---
// =================================================================

const itemPedidoSchema = z.object({
  productoId: z
    .number()
    .int()
    .positive("El productoId debe ser un número positivo."),
  cantidad: z
    .number()
    .int()
    .positive("La cantidad debe ser un entero positivo."),
});

const direccionSchema = z.object({
  calle: z.string().min(2, "La calle es obligatoria."),
  altura: z.string().min(1, "La altura es obligatoria."),
  piso: z.string().optional(),
  departamento: z.string().optional(),
  codigoPostal: z.string().regex(/^\d+$/, "Debe contener solo números."),
  ciudad: z.string().min(2, "La ciudad es obligatoria."),
  provincia: z.string().min(2, "La provincia es obligatoria."),
  pais: z.string(),
});

export const crearPedidoSchema = z.object({
  compradorId: z
    .number()
    .int()
    .positive("El compradorId debe ser un número positivo."),
  items: z
    .array(itemPedidoSchema)
    .min(1, "El pedido debe tener al menos un item."),
  moneda: monedaSchema,
  direccionDeEntrega: direccionSchema,
});

export const cancelarPedidoSchema = z.object({
  usuarioId: z.number().int().positive("El usuarioId no puede estar vacío."),
  motivo: z
    .string()
    .min(5, "El motivo debe tener al menos 5 caracteres.")
    .optional(),
});

export const enviarPedidoSchema = z.object({
  usuarioId: z
    .number()
    .int()
    .positive("El usuarioId (vendedor) no puede estar vacío."),
});

export const aceptarPedidoSchema = z.object({
  usuarioId: z
    .number()
    .int()
    .positive("El usuarioId (vendedor) no puede estar vacío."),
});
