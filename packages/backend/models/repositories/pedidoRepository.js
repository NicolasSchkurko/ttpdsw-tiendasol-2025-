import fs from "node:fs/promises";
import path from "node:path";

import { Pedido } from "../entities/Pedido.js";
import { Usuario } from "../entities/Usuario.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";

import dotenv from "dotenv"
import mongoose from "mongoose"
import pedidoSchema from "../../schemas/pedidoSchemaMongo.js"

dotenv.config()

export class PedidoRepository {

  constructor() {
    this.mongoose = mongoose
    this.ur = process.env.DB_USERS_URI
    this.PedidoModel =  mongoose.model('Pedidos', pedidoSchema, 'Pedidos')
  }

  static pedidoPath = path.join("data", "pedidos.json");

  /**
   * Crea un pedido.
   * @param {Pedido} pedido - El pedido a crear
   * @returns {Promise<Pedido>} El pedido creado con su ID asignado.
   */
  async crear(pedido) {
    //console.log("Creando pedido en repo...")

    const pedidos = await this.buscarTodos();

    const maxId = await this.crearID()


    pedido.id = String(maxId);
    
    pedidos.push(pedido);
    await fs.writeFile(
      PedidoRepository.pedidoPath,
      JSON.stringify(pedidos, null, 2),
    );

    console.log("Pedido a guardar: ", pedido.toJSON())

    const pedidoAGuardar = pedido.toJSON()

    const respuesta = await this.PedidoModel.create(pedidoAGuardar)

    console.log(respuesta.toJSON())

    return pedido;
  }

  /**
   * Maneja la cancelación de un pedido.
   * @param {string} idPedido - El ID del pedido a cancelar.
   * @param {Usuario} usuario - El usuario que realiza la cancelación.
   * @param {string} motivo - El motivo de la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  
  async cancelarPedido(idPedido, usuario, motivo) {

    const pedidoACancelar = await this.buscarPedido(idPedido)

    const pedidoEntity = mapToPedido(pedidoACancelar)
    
    await pedidoEntity.marcarComoCancelado(usuario, motivo)

    //LOGICA DE MORGAN PARA GUARDAR EN MONGO (PERO NO FUNCIONA)
    await this.PedidoModel.updateOne({id: idPedido}, {$set: pedidoEntity.toJSON() }, {strict: false})
    
    return await pedidoEntity
  }

  async enviarPedido(idPedido, vendedor) {
    
    const pedidoAEnviar = await this.buscarPedido(idPedido)

    const pedidoEntity = mapToPedido(pedidoAEnviar)
    
    await pedidoEntity.marcarComoEnviado(vendedor)
    
    await this.PedidoModel.updateOne({id: idPedido}, {$set: pedidoEntity.toJSON() }, {strict: false})

    return pedidoEntity;
  }

  /**
   * Busca un pedido por su ID.
   * @param {string} idPedido - El ID del pedido a cancelar.
   * @returns {Promise<Pedido>} El pedido solicitado.
   */

  async buscarPedido(idPedido){
    const pedidoBuscado = await this.PedidoModel.findOne({id: idPedido}, { _id: 0 }).lean()
    
    if (!pedidoBuscado) {
      throw new PedidoNoExiste(idPedido);
    }

    return pedidoBuscado
  }

  /**
   * trae todos los pedidos.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */

  async buscarTodos() {
    const pedidos = await this.PedidoModel.find({}, { _id: 0 })
    return pedidos
  }

  /**
   * Busca el historial de pedidos para un usuario concreto.
   * @param {string} idUser - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  
  async historialUser(idUser) {
    const pedidosUser = await this.PedidoModel.find({'comprador.id': String(idUser)}, { _id: 0 }).lean()
    return pedidosUser
  }

  async crearID(){
    const maxID = await this.PedidoModel.findOne().sort({ id: -1 }).lean()

    const numberMaxId = parseInt(maxID.id) +1

    console.log("Max ID: ", numberMaxId)

    return String(numberMaxId)
  }

  async connectDB(){
    this.mongoose.connect(this.ur)
    .then(() => {console.log("Conectado a MongoDB de Pedidos Repo")})
    .catch((err) => {console.error("Error de conexion", err)})
  }
}

// --- Funciones de Mapeo ---

/**
 * Mapea una lista de objetos planos a una lista de instancias de Pedido.
 * @param {object[]} dataObjects - La lista de objetos planos a mapear.
 * @returns {Pedido[]} La lista de instancias de Pedido mapeadas.
 */

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}

/**
 * Mapea un objeto plano a una instancia de Pedido.
 * @param {object} dataObject - El objeto plano a mapear.
 * @returns {Pedido} La instancia de Pedido mapeada.
 */
function mapToPedido(dataObject) {
  const compradorPlano = dataObject.comprador;

  const comprador = new Usuario(
    compradorPlano.id,
    compradorPlano.nombre,
    compradorPlano.email,
    compradorPlano.telefono,
    compradorPlano.tipo,
    new Date(compradorPlano.fechaAlta),
  );

  const itemsPedidos = dataObject.itemsPedidos.map((item) => {
    const productoPlano = item.producto;
    const vendedorPlano = productoPlano.vendedor;
    const vendedor = new Usuario(
      vendedorPlano.id,
      vendedorPlano.nombre,
      vendedorPlano.email,
      vendedorPlano.telefono,
      vendedorPlano.tipo,
      new Date(vendedorPlano.fechaAlta),
    );

    const producto = new Producto(
      productoPlano.id,
      vendedor,
      productoPlano.titulo,
      productoPlano.descripcion,
      productoPlano.precioUnitario,
      productoPlano.categorias,
      productoPlano.moneda,
      productoPlano.stock,
      productoPlano.fotos,
      productoPlano.disponible,
    );
    return new ItemPedido(producto, item.cantidad);
  });

  const pedido = new Pedido(
    dataObject.id,
    comprador,
    itemsPedidos,
    dataObject.moneda,
    dataObject.direccionDeEntrega,
  );

  pedido.estadoPedido = dataObject.estadoPedido;
  pedido.fechaCreacion = new Date(dataObject.fechaCreacion);

  return pedido;
}