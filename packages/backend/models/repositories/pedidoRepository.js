import { Pedido } from "../entities/Pedido.js";
import { Usuario } from "../entities/Usuario.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import mongoose from "mongoose";
import { pedidoSchema } from "../../schemas/pedidoSchemaMongo.js";

export class PedidoRepository {
  constructor() {
    this.PedidoModel = mongoose.model("Pedidos", pedidoSchema);
  }

  crear(pedido) {
    return this.crearID()
      .then((id) => {
        pedido.id = id;
        return this.PedidoModel.create(pedido.toJSON());
      })
      .then((newPedido) => mapToPedido(newPedido));
  }

  cancelarPedido(idPedido, usuario, motivo) {
    return this.buscarPedido(idPedido).then((pedidoEntity) => {
      return Promise.resolve(pedidoEntity.marcarComoCancelado(usuario, motivo))
        .then(() => {
          return this.PedidoModel.updateOne(
            { id: idPedido },
            { $set: pedidoEntity.toJSON() },
            { strict: false }
          );
        })
        .then(() => pedidoEntity);
    });
  }

  aceptarPedido(idPedido, usuario) {
    return this.buscarPedido(idPedido).then((pedidoEntity) => {
      pedidoEntity.marcarComoAceptado(usuario); // cambia el estado internamente
      return this.PedidoModel.updateOne(
        { id: idPedido },
        { $set: pedidoEntity.toJSON() },
        { strict: false }
      ).then(() => pedidoEntity); // guarda el cambio en MongoDB
    });
  }

  enviarPedido(idPedido, vendedor) {
    return this.buscarPedido(idPedido).then((pedidoEntity) => {
      return Promise.resolve(pedidoEntity.marcarComoEnviado(vendedor))
        .then(() => {
          return this.PedidoModel.updateOne(
            { id: idPedido },
            { $set: pedidoEntity.toJSON() },
            { strict: false }
          );
        })
        .then(() => pedidoEntity);
    });
  }

  actualizar(pedidoEntity) {
    return this.PedidoModel.updateOne(
      { id: pedidoEntity.id },
      { $set: pedidoEntity.toJSON() },
      { strict: false }
    ).then(() => pedidoEntity);
  }

  buscarPedido(idPedido) {
    return this.PedidoModel.findOne({ id: idPedido })
      .lean()
      .then((pedidoBuscado) => {
        if (!pedidoBuscado) {
          throw new PedidoNoExiste(idPedido);
        }
        return mapToPedido(pedidoBuscado);
      });
  }

  buscarTodos(filtroDb, opciones = {}) {
    const { limite, offset, sortBy, sortOrder } = opciones;
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };
    const query = this.PedidoModel.find(filtroDb)
      .sort(sort)
      .skip(offset)
      .limit(limite);
    const totalPromise = this.PedidoModel.countDocuments(filtroDb);
    const pedidosPromise = query.lean().then((pedidos) => mapToPedidos(pedidos));

    return Promise.all([pedidosPromise, totalPromise]).then(([pedidos, total]) => {
      return { pedidos, total };
    });
  }

  historialUser(idUser) {
    return this.PedidoModel.find({ "comprador.id": idUser })
      .lean()
      .then((pedidosUser) => mapToPedidos(pedidosUser));
  }

  crearID() {
    return this.PedidoModel.findOne()
      .sort({ id: -1 })
      .then((maxId) => {
        const numberMaxId = maxId ? maxId.id + 1 : 1;
        return numberMaxId;
      });
  }

  connectDB(uri) {
    return mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde PedidoRepository"))
      .catch((err) => console.error("Error de conexión en PedidoRepository", err));
  }
}

// --- Funciones de Mapeo ---

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}

function mapToPedido(dataObject) {
  if (!dataObject) return null;

  const compradorId = dataObject.comprador?.id ?? dataObject.compradorId ?? null;

  const itemsPedidos = dataObject.itemsPedidos.map((item) => {
    return new ItemPedido({
      productoId: item.productoId ?? item.producto,
      cantidad: item.cantidad,
      precioUnitario: item.precioUnitario,
    });
  });

  const pedido = new Pedido(
    dataObject.id,
    compradorId,
    dataObject.vendedorId,
    itemsPedidos,
    dataObject.moneda,
    dataObject.direccionDeEntrega,
    dataObject.estadoPedido
  );

  pedido.fechaCreacion = new Date(dataObject.fechaCreacion);
  pedido.settearEstado(); // ← esta línea es clave

  return pedido;
}