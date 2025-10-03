import mongoose from "mongoose"

//NOTA EZE: puede que zod te lo resuelva, pero dejo esto por las dudas
//en teoria los datos en la base de datos ya estan validados antes de ser guardados
//asi que no deberia haber problemas de validacion al leerlos
//pero bueno, por las dudas lo dejo

const usuarioSchema = new mongoose.Schema({
  id: String,
  nombre: String,
  email: String,
  telefono: String,
  tipo: String,
  fechaAlta: Date
});

const vendedorSchema = new mongoose.Schema({
  id: String,
  nombre: String,
  email: String,
  telefono: String,
  tipo: String,
  fechaAlta: Date
});

const productoSchema = new mongoose.Schema({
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
});

const itemPedidoSchema = new mongoose.Schema({
  producto: productoSchema,
  cantidad: Number,
  precioUnitario: Number,
  precioTotal: Number
});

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
});

const pedidoSchema = new mongoose.Schema({
  id: String,
  comprador: usuarioSchema,
  itemsPedidos: [itemPedidoSchema],
  total: Number,
  moneda: String,
  direccionDeEntrega: direccionSchema,
  estadoPedido: String,
  fechaCreacion: Date
});


export default {pedidoSchema}