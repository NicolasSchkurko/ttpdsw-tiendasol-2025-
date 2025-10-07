import { Pedido } from "../entities/Pedido.js";
import { Usuario } from "../entities/Usuario.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";

import dotenv from "dotenv";
import mongoose from "mongoose";
import { pedidosSchema2, notificacionSchema } from "../../schemas/pedidoSchemaMongo.js";

dotenv.config();

export class PedidoRepository {
  constructor() {
    this.mongoose = mongoose;
    this.ur = process.env.DB_USERS_URI;
    this.PedidoModel = mongoose.model('Pedidos', pedidosSchema2, 'Pedidos');
    this.NotificacionModel = mongoose.model('Notificaciones', notificacionSchema, 'Notificaciones')
  }

  /**
   * Crea un pedido en Mongo.
   * @param {Pedido} pedido - El pedido a crear
   * @returns {Promise<Pedido>} El pedido creado.
   */
  async crear(pedido) {
    console.log("Objeto plano a guardar:", pedido.toJSON());

    //await pedido.esDelMismoVendedor()

    const id = await this.crearID()

    pedido.id = id

    const mongoosePedido = new this.PedidoModel(pedido.toJSON());
    const newPedido = await mongoosePedido.save();
    
    return mapToPedido(newPedido);
  }

  /**
   * Maneja la cancelación de un pedido.
   * @param {string} idPedido - El ID del pedido a cancelar.
   * @param {Usuario} usuario - El usuario que realiza la cancelación.
   * @param {string} motivo - El motivo de la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado.
   */
  async cancelarPedido(idPedido, usuario, motivo) {
    
    const pedidoEntity = await this.buscarPedido(idPedido);

    await pedidoEntity.marcarComoCancelado(usuario, motivo);

    await this.subirNotificacion(pedidoEntity);

    await this.PedidoModel.updateOne({ id: idPedido }, { $set: pedidoEntity.toJSON() }, { strict: false });
    
    return pedidoEntity;
  }

  async enviarPedido(idPedido, vendedor) {
    
    const pedidoEntity = await this.buscarPedido(idPedido);
    
    await pedidoEntity.marcarComoEnviado(vendedor);

    await this.subirNotificacion(pedidoEntity);
    
    await this.PedidoModel.updateOne({ id: idPedido }, { $set: pedidoEntity.toJSON() }, { strict: false });
    
    return pedidoEntity;
  }

  /**
   * Busca un pedido por su ID en Mongo.
   * @param {string} idPedido - El ID del pedido a buscar.
   * @returns {Promise<Pedido>} El pedido solicitado como una entidad.
   */
  async buscarPedido(idPedido) {
    const pedidoBuscado = await this.PedidoModel.findOne({ id: String(idPedido) }, { _id: 0 }).lean();
    
    if (!pedidoBuscado) {
      throw new PedidoNoExiste(idPedido);
    }
    
    return mapToPedido(pedidoBuscado);
  }

  /**
   * Trae todos los pedidos desde Mongo.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */
  async buscarTodos() {
    const pedidos = await this.PedidoModel.find({}, { _id: 0 }).lean();
    return mapToPedidos(pedidos);
  }

  /**
   * Busca el historial de pedidos para un usuario concreto en Mongo.
   * NOTA DE NICO: Me parece que tiene  mas sentido que este aca a que este en el usuarioService
   * porque es el pedidoRepository el que sabe como buscar pedidos en la base de datos.
   * 
   * @param {string} idUser - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  async historialUser(idUser) {
    const pedidosUser = await this.PedidoModel.find({ 'comprador.id': String(idUser) }, { _id: 0 }).lean();
    return mapToPedidos(pedidosUser);
  }

  async connectDB() {
    this.mongoose.connect(this.ur)
      .then(() => { console.log("Conectado a MongoDB de Pedidos Repo"); })
      .catch((err) => { console.error("Error de conexion en Pedidos Repo", err); });
  }

  async crearID(){
    const maxId = await this.PedidoModel.findOne().sort({ id: -1 });
    const numberMaxId = maxId ? parseInt(maxId.id) + 1 : 1;
    return String(numberMaxId);

  }

  async subirNotificacion(pedido){
    const notificacionNueva = pedido.notificaciones[0].toJSON()

    await this.NotificacionModel.create(notificacionNueva)
  }

}

// --- Funciones de Mapeo ---

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}

function mapToPedido(dataObject) {
  // 1. Reconstruir el comprador como Usuario con solo el ID
  const comprador = new Usuario(dataObject.comprador);

  // 2. Reconstruir los ítems del pedido
  const itemsPedidos = dataObject.itemsPedidos.map((item) => {
    return new ItemPedido(
      item.producto,           // productoId
      item.cantidad,
      item.vendedorId,         // vendedorId como ObjectId
      item.precioUnitario
    );
  });

  // 3. Construir el Pedido
  const pedido = new Pedido(
    dataObject.id,
    comprador,
    itemsPedidos,
    dataObject.moneda,
    dataObject.direccionDeEntrega
  );

  // 4. Asignar estado y fecha
  pedido.estadoPedido = dataObject.estadoPedido;
  pedido.fechaCreacion = new Date(dataObject.fechaCreacion);

  return pedido;
}
