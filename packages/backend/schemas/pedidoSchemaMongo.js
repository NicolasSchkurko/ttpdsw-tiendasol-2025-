import mongoose from "mongoose";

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

const itemPedidoSchema = new mongoose.Schema({
  producto: productoSchema,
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

// Exportación
export { usuarioSchema };