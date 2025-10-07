import mongoose from "mongoose";
import { boolean } from "zod";

// --- Subdocumentos sin _id ---
const usuarioSchema = new mongoose.Schema({
  id: String,
  nombre: String,
  email: String,
  telefono: String,
  tipo: String,
  fechaAlta: Date
}, { _id: false });

// _id generado automáticamente
export const usuarioSchema2 = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  telefono: { type: String, required: true },
  tipo: { type: String, enum: ["comprador", "vendedor", "admin"], required: true },
  fechaAlta: { type: Date, required: true }
}, { versionKey: false });


const vendedorSchema = new mongoose.Schema({
  id: String,
  nombre: String,
  email: String,
  telefono: String,
  tipo: String,
  fechaAlta: Date
}, { _id: false });

export const notificacionSchema = new mongoose.Schema({
  id: String,
  usuarioDestino: usuarioSchema,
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
}, { _id: false });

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
  producto: String,
  cantidad: Number,
  precioUnitario: Number,
  precioTotal: Number
}, { _id: false });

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
}, { _id: false });

// --- Documento principal sin __v ---
export const pedidoSchema = new mongoose.Schema({
  id: String,
  comprador: usuarioSchema,
  itemsPedidos: [itemPedidoSchema],
  total: Number,
  moneda: String,
  direccionDeEntrega: direccionSchema,
  estadoPedido: String,
  fechaCreacion: Date
}, { versionKey: false });

// _id generado automáticamente
export const pedidosSchema2 = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  comprador: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
  itemsPedidos: { type: [itemPedidoSchema], required: true },
  total: { type: Number, required: true },
  moneda: { type: String, required: true },
  direccionDeEntrega: { type: direccionSchema, required: true },
  estadoPedido: { type: String, required: true },
  fechaCreacion: { type: Date, required: true }
}, { versionKey: false });

// Exportación
export { usuarioSchema };