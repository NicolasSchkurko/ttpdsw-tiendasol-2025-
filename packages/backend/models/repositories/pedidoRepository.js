import fs from "node:fs/promises";
import path from "node:path";

import { Pedido } from "../entities/Pedido.js";
import { Usuario } from "../entities/Usuario.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { TipoEstadoPedido } from "../../utils/enums.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import { PedidoEntregado } from "../../errors/PedidoEntregado.js";

export class PedidoRepository {
  static pedidoPath = path.join("data", "pedidos.json");

  async crear(pedido) {
    const pedidos = await this.buscarTodos();
    
    // TODO: habria que hacerlo mas expresivo
    const maxId = pedidos.reduce(
      (max, p) => (parseInt(p.id) > max ? parseInt(p.id) : max),
      0
    );
    pedido.id = String(maxId + 1);

    pedidos.push(pedido);
    await fs.writeFile(
      PedidoRepository.pedidoPath,
      JSON.stringify(pedidos, null, 2),
    );
    return pedido;
  }

  async cancelarPedido(idPedido, usuario, motivo) {
    const pedidos = await this.buscarTodos();
    const pedidoIndex = pedidos.findIndex((p) => String(p.id) === String(idPedido));

    if (pedidoIndex === -1) {
      throw new PedidoNoExiste(idPedido);
    }

    const pedidoACancelar = pedidos[pedidoIndex];

    if (pedidoACancelar.estadoPedido === TipoEstadoPedido.ENVIADO) {
      throw new PedidoEntregado(idPedido);
    }

    pedidoACancelar.actualizarNuevoEstado(
      TipoEstadoPedido.CANCELADO,
      usuario,
      motivo,
    );
    
    pedidos[pedidoIndex] = pedidoACancelar;

    await fs.writeFile(
      PedidoRepository.pedidoPath,
      JSON.stringify(pedidos, null, 2),
    );
    return pedidoACancelar;
  }

  async buscarPedido(idPedido) {
    const pedidos = await this.buscarTodos();
    const pedidoBuscado = pedidos.find(
      (p) => String(p.id) === String(idPedido),
    );

    if (!pedidoBuscado) {
      throw new PedidoNoExiste(idPedido);
    }

    return pedidoBuscado;
  }

  async buscarTodos() {
    try {
        const data = await fs.readFile(PedidoRepository.pedidoPath, "utf-8");
        const dataObjects = JSON.parse(data);
        return mapToPedidos(dataObjects);
    } catch (error) {
        if (error.code === 'ENOENT') return [];
        throw error;
    }
  }

  async historialUser(idUser) {
    const pedidos = await this.buscarTodos();
    return pedidos.filter(
      (p) => String(p.comprador.id) === String(idUser),
    );
  }
}

// --- Funciones de Mapeo ---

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

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}

