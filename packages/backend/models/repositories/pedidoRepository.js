import { Pedido } from "../entities/Pedido.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import mongoose from "mongoose";
import { pedidoSchema } from "../../schemas/pedidoSchemaMongo.js";

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

const CounterModel =
  mongoose.models.Counter || mongoose.model("Counter", counterSchema);

export class PedidoRepository {
  constructor() {
    this.PedidoModel = mongoose.model("Pedidos", pedidoSchema);
  }

  async crearID() {
    const counterName = "pedido_id";

    let counter = await CounterModel.findByIdAndUpdate(
      counterName,
      { $inc: { seq: 1 } },
      { new: true }
    );

    if (!counter) {
      const maxPedido = await this.PedidoModel.findOne().sort({ id: -1 });
      const maxId = maxPedido ? maxPedido.id : 0;

      try {
        counter = await CounterModel.create({
          _id: counterName,
          seq: maxId + 1,
        });
      } catch (error) {
        if (error.code === 11000) {
          counter = await CounterModel.findByIdAndUpdate(
            counterName,
            { $inc: { seq: 1 } },
            { new: true }
          );
        } else {
          throw error;
        }
      }
    }

    return counter.seq;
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
            { strict: false },
          );
        })
        .then(() => pedidoEntity);
    });
  }

  aceptarPedido(idPedido, usuario) {
    return this.buscarPedido(idPedido).then((pedidoEntity) => {
      pedidoEntity.marcarComoAceptado(usuario);
      return this.PedidoModel.updateOne(
        { id: idPedido },
        { $set: pedidoEntity.toJSON() },
        { strict: false },
      ).then(() => pedidoEntity);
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
        .then(() => pedidoEntity);
    });
  }

  actualizar(pedidoEntity) {
    return this.PedidoModel.updateOne(
      { id: pedidoEntity.id },
      { $set: pedidoEntity.toJSON() },
      { strict: false },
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

    return Promise.all([pedidosPromise, totalPromise]).then(
      ([pedidos, total]) => {
        return { pedidos, total };
      },
    );
  }

  historialUser(idUser) {
    return this.PedidoModel.find({ "comprador.id": idUser })
      .lean()
      .then((pedidosUser) => mapToPedidos(pedidosUser));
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

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}

function mapToPedido(dataObject) {
  if (!dataObject) return null;

  const compradorId =
    dataObject.comprador?.id ?? dataObject.compradorId ?? null;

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
    dataObject.estadoPedido,
  );

  pedido.fechaCreacion = new Date(dataObject.fechaCreacion);
  pedido.settearEstado();

  return pedido;
}