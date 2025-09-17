import { z } from "zod";

export const monedaSchema = z.enum(["DOLAR_USA", "PESO_ARG", "REALES"]);
export const estadoPedidoSchema = z.enum([
  "PENDIENTE",
  "CONFIRMADO",
  "EN_PREPARACION",
  "ENTREGADO",
  "CANCELADO",
]);
export const tipoUsuarioSchema = z.enum(["COMPRADOR", "VENDEDOR", "ADMIN"]);
export const categoriaSchema = z.string();

export const usuarioSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  email: z.string().email(),
  telefono: z.string(),
  tipo: tipoUsuarioSchema,
  fechaAlta: z.string().transform(str => new Date(str)),
});

export const productoSchema = z.object({
  id: z.string(),
  vendedor: usuarioSchema,
  titulo: z.string(),
  descripcion: z.string(),
  categorias: z.array(categoriaSchema),
  precio: z.number(),
  moneda: monedaSchema,
  stock: z.number(),
  fotos: z.array(z.string().url()),
  activo: z.boolean(),
});

export const itemPedidoSchema = z.object({
  producto: productoSchema,
  cantidad: z.number(),
  precioUnitario: z.number(),
});

export const direccionEntregaSchema = z.object({
  calle: z.string(),
  altura: z.string(),
  piso: z.string(),
  departamento: z.string(),
  codigoPostal: z.string(),
  ciudad: z.string(),
  provincia: z.string(),
  pais: z.string(),
  lat: z.string(),
  lon: z.string(),
});

export const cambioEstadoPedidoSchema = z.object({
  usuario: z.lazy(() => idTransform),
  pedido: z.lazy(() => idTransform), //da error de otra forma porque el idTransform aun no existe
  motivo: z.string().optional(),
});

export const pedidoSchema = z.object({
  id: z.string().optional(),
  comprador: usuarioSchema,
  itemsPedidos: z.array(itemPedidoSchema),
  total: z.number(),
  moneda: monedaSchema,
  direccionDeEntrega: direccionEntregaSchema,
  estadoPedido: estadoPedidoSchema,
  fechaCreacion: z.string().transform(str => new Date(str)),
  cambiosEstadoPedido: z.array(cambioEstadoPedidoSchema),
});

export const notificacionSchema = z.object({
  id: z.string().optional(),
  usuarioDestino: usuarioSchema,
  mensaje: z.string(),
  fechaAlta: z.string().transform(str => new Date(str)),
  leido: z.boolean().default(false),
  fechaLeida: z.string().transform(str => new Date(str)).optional(),
});

export const idTransform = z.string().transform((val, ctx) => {
  const parsed = Number(val);
  if (isNaN(parsed)) {
    ctx.addIssue({
      code: "custom",
      message: "El id debe ser un número válido",
    });
    return z.NEVER;
  }
  return parsed;
});
