import { Pedido } from "../entities/Pedido.js";
import { Usuario } from "../entities/Usuario.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import mongoose from "mongoose";
import { pedidoSchema } from "../../schemas/pedidoSchemaMongo.js";

export class PedidoRepository {
  constructor() {
    this.PedidoModel = mongoose.model("Pedidos", pedidoSchema);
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
        console.log("DDDDDDDDDDDDD");
        console.log(newPedido);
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
    return this.PedidoModel.findOne({ id: String(idPedido) })
      .lean()
      .then((pedidoBuscado) => {
        if (!pedidoBuscado) {
          throw new PedidoNoExiste(idPedido);
        }
        return mapToPedido(pedidoBuscado);
      });
  }

  /**
   * Trae todos los pedidos desde Mongo con paginación y ordenamiento.
   * @param {object} filtroDb - Objeto con los criterios de busqueda.
   * @param {object} opciones - Opciones de paginación y orden.
   * @returns {Promise<{pedidos: Pedido[], total: number}>} Una lista de pedidos y el conteo total.
   */
  buscarTodos(filtroDb, opciones = {}) {
    // 1. Extraemos las opciones (los defaults ya vienen del service)
    const { limite, offset, sortBy, sortOrder } = opciones;

    // 2. Creamos el objeto de ordenamiento para Mongoose
    // (ej: { fechaCreacion: -1 } para 'desc')
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

    // 3. Creamos la consulta principal aplicando filtros, orden, skip y limit
    const query = this.PedidoModel.find(filtroDb)
      .sort(sort)
      .skip(offset)
      .limit(limite);

    // 4. Creamos la consulta para contar el total de documentos (solo con filtro)
    const totalPromise = this.PedidoModel.countDocuments(filtroDb);

    // 5. Ejecutamos la consulta principal y la mapeamos
    const pedidosPromise = query.lean().then((pedidos) => {
      return mapToPedidos(pedidos);
    });

    // 6. Ejecutamos ambas promesas en paralelo y devolvemos el objeto esperado
    return Promise.all([pedidosPromise, totalPromise]).then(
      ([pedidos, total]) => {
        return { pedidos, total };
      },
    );
  }
  /**
   * Busca el historial de pedidos para un usuario concreto en Mongo.
   * @param {string} idUser - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  historialUser(idUser) {
    // CAMBIO: Se eliminó la proyección { _id: 0 }
    return this.PedidoModel.find({ "comprador.id": String(idUser) })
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
    null,
    compradorPlano.fechaAlta,
  );
  console.log("PPPPPPPPPPPPPP");
  console.log(comprador);
  console.log(compradorPlano);

  const itemsPedidos = dataObject.itemsPedidos.map((item) => {
    const productoPlano = item.producto;
    const vendedorPlano = productoPlano.vendedor;
    const vendedor = new Usuario(
      vendedorPlano.id,
      vendedorPlano.nombre,
      vendedorPlano.email,
      vendedorPlano.telefono,
      vendedorPlano.tipo,
      null,
      new Date(),
    );

    console.log("PPPPPPPPPPPPPP");
    console.log(vendedor);
    console.log(vendedorPlano);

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
    dataObject.estadoPedido,
  );

  pedido.fechaCreacion = new Date(dataObject.fechaCreacion);

  return pedido;
}