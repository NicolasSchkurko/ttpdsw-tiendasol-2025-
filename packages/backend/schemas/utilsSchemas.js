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
// --- Schemas de otros objetos ---
// =================================================================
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



