import { Pedido } from "../entities/Pedido.js";
import { Usuario } from "../entities/Usuario.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import mongoose from "mongoose";
import {
  pedidoSchema,
  notificacionSchema,
} from "../../schemas/pedidoSchemaMongo.js";

export class PedidoRepository {
  constructor() {
    this.PedidoModel = mongoose.model("Pedidos", pedidoSchema);
    this.NotificacionModel = mongoose.model(
      "Notificaciones",
      notificacionSchema,
    );
  }
  /**
   * Crea un pedido en Mongo.
   * @param {Pedido} pedido - El pedido a crear
   * @returns {Promise<Pedido>} El pedido creado.
   */
  async crear(pedido) {
    await pedido.esDelMismoVendedor();

    const id = await this.crearID();

    pedido.id = id;

    const newPedido = await this.PedidoModel.create(pedido.toJSON());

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

    const notificacionNueva = pedidoEntity.notificaciones[0].toJSON(); //mejorable

    await this.NotificacionModel.create(notificacionNueva);

    await this.PedidoModel.updateOne(
      { id: idPedido },
      { $set: pedidoEntity.toJSON() },
      { strict: false },
    );

    return pedidoEntity;
  }

  async enviarPedido(idPedido, vendedor) {
    const pedidoEntity = await this.buscarPedido(idPedido);

    await pedidoEntity.marcarComoEnviado(vendedor);

    await this.PedidoModel.updateOne(
      { id: idPedido },
      { $set: pedidoEntity.toJSON() },
      { strict: false },
    );

    return pedidoEntity;
  }

  /**
   * Busca un pedido por su ID en Mongo.
   * @param {string} idPedido - El ID del pedido a buscar.
   * @returns {Promise<Pedido>} El pedido solicitado como una entidad.
   */
  async buscarPedido(idPedido) {
    const pedidoBuscado = await this.PedidoModel.findOne(
      { id: String(idPedido) },
      { _id: 0 },
    ).lean();

    if (!pedidoBuscado) {
      throw new PedidoNoExiste(idPedido);
    }

    return mapToPedido(pedidoBuscado);
  }

  /**
   * Trae todos los pedidos desde Mongo.
   * @param {object} filtroDb - Objeto con los criterios de busqueda.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */
  async buscarTodos(filtroDb) {
    const pedidos = await this.PedidoModel.find(filtroDb).lean();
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
    const pedidosUser = await this.PedidoModel.find(
      { "comprador.id": String(idUser) },
      { _id: 0 },
    ).lean();
    return mapToPedidos(pedidosUser);
  }

  async crearID() {
    const maxId = await this.PedidoModel.findOne().sort({ id: -1 });
    const numberMaxId = maxId ? parseInt(maxId.id) + 1 : 1;
    return String(numberMaxId);
  }

  async subirNotificacion(pedido) {
    const ultimoNotif = await this.NotificacionModel.findOne().sort({ id: -1 });
    const maxId = ultimoNotif ? parseInt(ultimoNotif.id) : 0;

    const notificacionAsubir = pedido.notificaciones[0];
    notificacionAsubir.id = String(maxId + 1);

    await this.NotificacionModel.create(notificacionAsubir.toJSON());
  }

  async connectDB(uri) {
    await mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde PedidoRepository"))
      .catch((err) =>
        console.error("Error de conexión en PedidoRepository", err),
      );
  }
}

// --- Funciones de Mapeo ---

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}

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
