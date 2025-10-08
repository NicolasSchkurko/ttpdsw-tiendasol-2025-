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
  crear(pedido) {
    return Promise.resolve(pedido.esDelMismoVendedor())
      .then(() => this.crearID())
      .then((id) => {
        pedido.id = id;
        return this.PedidoModel.create(pedido.toJSON());
      })
      .then((newPedido) => {
        return mapToPedido(newPedido);
      });
  }

  /**
   * Maneja la cancelación de un pedido.
   * @param {string} idPedido - El ID del pedido a cancelar.
   * @param {Usuario} usuario - El usuario que realiza la cancelación.
   * @param {string} motivo - El motivo de la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado.
   */
  cancelarPedido(idPedido, usuario, motivo) {
    return this.buscarPedido(idPedido).then((pedidoEntity) => {
      return Promise.resolve(pedidoEntity.marcarComoCancelado(usuario, motivo))
        .then(() => {
          const notificacionNueva = pedidoEntity.notificaciones[0].toJSON(); //mejorable
          return this.NotificacionModel.create(notificacionNueva);
        })
        .then(() => {
          return this.PedidoModel.updateOne(
            { id: idPedido },
            { $set: pedidoEntity.toJSON() },
            { strict: false },
          );
        })
        .then(() => {
          return pedidoEntity;
        });
    });
  }

  enviarPedido(idPedido, vendedor) {
    return this.buscarPedido(idPedido).then((pedidoEntity) => {
      return Promise.resolve(pedidoEntity.marcarComoEnviado(vendedor))
        .then(() => {
          return this.PedidoModel.updateOne(
            { id: idPedido },
            { $set: pedidoEntity.toJSON() },
            { strict: false },
          );
        })
        .then(() => {
          return pedidoEntity;
        });
    });
  }

  /**
   * Busca un pedido por su ID en Mongo.
   * @param {string} idPedido - El ID del pedido a buscar.
   * @returns {Promise<Pedido>} El pedido solicitado como una entidad.
   */
  buscarPedido(idPedido) {
    return this.PedidoModel.findOne({ id: String(idPedido) }, { _id: 0 })
      .lean()
      .then((pedidoBuscado) => {
        if (!pedidoBuscado) {
          throw new PedidoNoExiste(idPedido);
        }
        return mapToPedido(pedidoBuscado);
      });
  }

  /**
   * Trae todos los pedidos desde Mongo.
   * @param {object} filtroDb - Objeto con los criterios de busqueda.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */
  buscarTodos(filtroDb, opcionesPaginacion = {}) {
    const { pagina = 1, limite } = opcionesPaginacion; // Valores predeterminados
    let query;

    if (!limite) {
      // Si no se proporciona un límite, devuelve todos los resultados
      query = this.PedidoModel.find(filtroDb);
    } else {
      const parsedLimite = parseInt(limite, 10);
      const parsedPagina = parseInt(pagina, 10);
      const skip = (parsedPagina - 1) * parsedLimite;
      query = this.PedidoModel.find(filtroDb).skip(skip).limit(parsedLimite);
    }

    return query.lean().then((pedidos) => {
      return mapToPedidos(pedidos);
    });
  }
  /**
   * Busca el historial de pedidos para un usuario concreto en Mongo.
   * @param {string} idUser - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  historialUser(idUser) {
    return this.PedidoModel.find({ "comprador.id": String(idUser) }, { _id: 0 })
      .lean()
      .then((pedidosUser) => {
        return mapToPedidos(pedidosUser);
      });
  }

  crearID() {
    return this.PedidoModel.findOne()
      .sort({ id: -1 })
      .then((maxId) => {
        const numberMaxId = maxId ? parseInt(maxId.id) + 1 : 1;
        return String(numberMaxId);
      });
  }

  subirNotificacion(pedido) {
    return this.NotificacionModel.findOne()
      .sort({ id: -1 })
      .then((ultimoNotif) => {
        const maxId = ultimoNotif ? parseInt(ultimoNotif.id) : 0;
        const notificacionAsubir = pedido.notificaciones[0];
        notificacionAsubir.id = String(maxId + 1);
        return this.NotificacionModel.create(notificacionAsubir.toJSON());
      });
  }

  connectDB(uri) {
    return mongoose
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
  if (!dataObject) return null;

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
