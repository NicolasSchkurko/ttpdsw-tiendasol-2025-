import mongoose from "mongoose";
import { boolean } from "zod";

// --- Esquema principal para la colección de Usuarios ---
// Este mantiene el ID único porque cada usuario en la colección de usuarios SÍ debe ser único.
export const usuarioSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  telefono: { type: String, required: true },
  tipo: { type: String, enum: ["comprador", "vendedor", "admin"], required: true },
  fechaAlta: { type: Date, required: true }
}, { versionKey: false });


// --- Esquemas para documentos EMBEBIDOS ---
// Estos no deben tener restricciones de unicidad porque son copias de datos.

const vendedorSchema = new mongoose.Schema({
  id: String,
  nombre: String,
  email: String,
  telefono: String,
  tipo: String,
  fechaAlta: Date
}, );

const compradorSchema = new mongoose.Schema({
    id: { type: String, required: true }, // No es 'unique' aquí
    nombre: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String, required: true },
    tipo: { type: String, required: true },
    fechaAlta: { type: Date, required: true }
}, );

// CORRECCIÓN: Creamos un esquema para el destinatario de la notificación que no impone un ID único.
const usuarioDestinoSchema = new mongoose.Schema({
    id: { type: String, required: true }, // No es 'unique' aquí
    nombre: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String, required: true },
    tipo: { type: String, required: true },
    fechaAlta: { type: Date, required: true }
}, );


export const notificacionSchema = new mongoose.Schema({
  id: String,
  usuarioDestino: usuarioDestinoSchema,
  mensaje: String,
  fechaAlta: Date,
  leida: Boolean,
  fechaLeida: Date
},{ versionKey: false})

export const productoSchema = new mongoose.Schema({
  id: String,
  vendedor: vendedorSchema,
  titulo: String,
  descripcion: String,
  precioUnitario: Number,
  categorias: [String],
  moneda: String,
  stock: Number,
  fotos: [String],
  disponible: Boolean
}, );

// _id generado automáticamente
export const productoSchema2 = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  vendedor: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  precioUnitario: { type: Number, required: true },
  categorias: { type: [String], required: true },
  moneda: { type: String, required: true },
  stock: { type: Number, required: true },
  fotos: { type: [String], required: true },
  disponible: { type: boolean, required: true }
}, { versionKey: false });

const itemPedidoSchema = new mongoose.Schema({
  producto: productoSchema,
  cantidad: Number,
  precioUnitario: Number,
  precioTotal: Number
}, );

const direccionSchema = new mongoose.Schema({
  calle: String,
  altura: String,
  piso: String,
  departamento: String,
  codigoPostal: String,
  ciudad: String,
  provincia: String,
  pais: String,
  lat: String,
  lon: String
}, );

// --- Documento principal de Pedido ---
export const pedidoSchema = new mongoose.Schema({
  id: String,
  comprador: compradorSchema,
  itemsPedidos: [itemPedidoSchema],
  total: Number,
  moneda: String,
  direccionDeEntrega: direccionSchema,
  estadoPedido: String,
  fechaCreacion: Date
}, { versionKey: false });

