import mongoose from "mongoose";
import { boolean } from "zod";

// --- Esquema de Usuario ---
export const usuarioSchema = new mongoose.Schema(
  {
    _id: { type: String }, // Usamos _id como nuestro ID principal
    nombre: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String, required: true },
    tipo: {
      type: String,
      enum: ["comprador", "vendedor", "admin"],
      required: true,
    },
    fechaAlta: { type: Date, required: true },
  },
  { versionKey: false, _id: false }, // _id: false le dice a Mongoose que no genere su propio _id
);

// --- Esquemas Embebidos ---

const vendedorSchema = new mongoose.Schema({
  _id: String, // Usamos _id
  nombre: String,
  email: String,
  telefono: String,
  tipo: String,
  fechaAlta: Date,
}, { _id: false }); // No queremos _id en subdocumentos

const compradorSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // Usamos _id
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  telefono: { type: String, required: true },
  tipo: { type: String, required: true },
  fechaAlta: { type: Date, required: true },
}, { _id: false }); // No queremos _id en subdocumentos

const usuarioDestinoSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // Usamos _id
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  telefono: { type: String, required: true },
  tipo: { type: String, required: true },
  fechaAlta: { type: Date, required: true },
}, { _id: false }); // No queremos _id en subdocumentos

// --- Esquema de Notificación ---
export const notificacionSchema = new mongoose.Schema(
  {
    _id: { type: String }, // Usamos _id
    usuarioDestino: usuarioDestinoSchema,
    mensaje: String,
    fechaAlta: Date,
    leida: Boolean,
    fechaLeida: Date,
  },
  { versionKey: false, _id: false }, // _id: false
);

// --- Esquema de Producto (Embebido en ItemPedido) ---
export const productoSchema = new mongoose.Schema({
  _id: String, // Usamos _id
  vendedor: vendedorSchema,
  titulo: String,
  descripcion: String,
  precioUnitario: Number,
  categorias: [String],
  moneda: String,
  stock: Number,
  fotos: [String],
  disponible: Boolean,
}, { _id: false }); // No queremos _id en subdocumentos

// --- Esquema de Producto 2 (Como colección principal) ---
// (Este es el que usa productoRepository.js)
export const productoSchema2 = new mongoose.Schema(
  {
    _id: { type: String }, // Usamos _id
    vendedor: {
      type: mongoose.Schema.Types.ObjectId, // Mantenemos la referencia de Mongo aquí
      ref: "Users",
      required: true,
    },
    titulo: { type: String, required: true },
    descripcion: { type: String, required: true },
    precioUnitario: { type: Number, required: true },
    categorias: { type: [String], required: true },
    moneda: { type: String, required: true },
    stock: { type: Number, required: true },
    fotos: { type: [String], required: true },
    disponible: { type: boolean, required: true },
  },
  { versionKey: false, _id: false }, // _id: false
);

// --- Esquema de ItemPedido (Embebido en Pedido) ---
const itemPedidoSchema = new mongoose.Schema({
  producto: productoSchema, // Usa el esquema de producto embebido
  cantidad: Number,
  precioUnitario: Number,
  precioTotal: Number,
}, { _id: false }); // No queremos _id en subdocumentos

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
  lon: String,
}, { _id: false }); // No queremos _id en subdocumentos

// --- Documento principal de Pedido ---
export const pedidoSchema = new mongoose.Schema(
  {
    _id: { type: String }, // Usamos _id
    comprador: compradorSchema,
    itemsPedidos: [itemPedidoSchema],
    total: Number,
    moneda: String,
    direccionDeEntrega: direccionSchema,
    estadoPedido: String,
    fechaCreacion: Date,
  },
  { versionKey: false, _id: false }, // _id: false
);

