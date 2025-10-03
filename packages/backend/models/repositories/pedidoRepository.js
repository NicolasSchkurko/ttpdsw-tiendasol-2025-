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

const DB_USERS_URI = process.env.DB_USERS_URI

mongoose.connect(DB_USERS_URI)
.then(() => {console.log("Conectado a MongoDB")})
.catch((err) => {console.error("Error de conexion", err)})

const PedidoModel = mongoose.model('Pedidos', pedidoSchema, 'Pedidos')


export class PedidoRepository {
  static pedidoPath = path.join("data", "pedidos.json");

  /**
   * Crea un pedido.
   * @param {Pedido} pedido - El pedido a crear
   * @returns {Promise<Pedido>} El pedido creado con su ID asignado.
   */
  async crear(pedido) {
    const pedidos = await this.buscarTodos();

    // TODO: habria que hacerlo mas expresivo
    const maxId = pedidos.reduce(
      (max, p) => (parseInt(p.id) > max ? parseInt(p.id) : max),
      0,
    );

    pedido.id = String(maxId + 1);

    pedidos.push(pedido);
    await fs.writeFile(
      PedidoRepository.pedidoPath,
      JSON.stringify(pedidos, null, 2),
    );
    return pedido;
  }

  /**
   * Maneja la cancelación de un pedido.
   * @param {string} idPedido - El ID del pedido a cancelar.
   * @param {Usuario} usuario - El usuario que realiza la cancelación.
   * @param {string} motivo - El motivo de la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  /*
  async cancelarPedido(idPedido, usuario, motivo) {
    const pedidos = await this.buscarTodos();

    // esto creo que es ineficiente para volumenes grandes de datos pero bueno
    const pedidoIndex = pedidos.findIndex(
      (p) => String(p.id) === String(idPedido),
    );

    if (pedidoIndex === -1) {
      throw new PedidoNoExiste(idPedido);
    }

    const pedidoACancelar = pedidos[pedidoIndex];

    pedidoACancelar.marcarComoCancelado(usuario, motivo);

    pedidos[pedidoIndex] = pedidoACancelar;

    await fs.writeFile(
      PedidoRepository.pedidoPath,
      JSON.stringify(pedidos, null, 2),
    );
    return pedidoACancelar;
  }*/

  async cancelarPedido(idPedido, usuario, motivo) {

    const pedidoACancelar = await this.buscarPedido(idPedido)

    const pedidoEntity = mapToPedido(pedidoACancelar)
    
    pedidoEntity.marcarComoCancelado(usuario, motivo)

    //LOGICA DE ACTUALIZACION EN MONGO (Intente si pasa algo si lo hago manual pero no pasa nada)
    //await PedidoModel.updateOne({id: '202'}, { $set: {estadoPedido: 'CANCELADO'}})

    console.log(pedidoEntity.toJSON())

    return await pedidoEntity
  }

  async enviarPedido(idPedido, vendedor) {
    const pedidos = await this.buscarTodos();

    // esto creo que es ineficiente para volumenes grandes de datos pero bueno
    const pedidoIndex = pedidos.findIndex(
      (p) => String(p.id) === String(idPedido),
    );

    if (pedidoIndex === -1) {
      throw new PedidoNoExiste(idPedido);
    }

    const pedidoAEnviar = pedidos[pedidoIndex];

    pedidoAEnviar.marcarComoEnviado(vendedor);

    pedidos[pedidoIndex] = pedidoAEnviar;

    await fs.writeFile(
      PedidoRepository.pedidoPath,
      JSON.stringify(pedidos, null, 2),
    );
    return pedidoAEnviar;
  }

  /**
   * Busca un pedido por su ID.
   * @param {string} idPedido - El ID del pedido a cancelar.
   * @returns {Promise<Pedido>} El pedido solicitado.
   */

  async buscarPedido(idPedido){
    const pedidoBuscado = await PedidoModel.findOne({id: idPedido}, { _id: 0 }).lean()
    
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
    const pedidos = await PedidoModel.find({}, { _id: 0 }).lean()
    return pedidos
  }

  /**
   * Busca el historial de pedidos para un usuario concreto.
   * @param {string} idUser - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  
  async historialUser(idUser) {
    const pedidosUser = await PedidoModel.find({'comprador.id': idUser}, { _id: 0 })
    return pedidosUser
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
  console.log(compradorPlano.id)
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

function actualizarAtrinutoPedido(idPedido, atributo, valor){
  PedidoModel.updateOne({id: String(idPedido)}, { $set: {atributo: valor} })
}