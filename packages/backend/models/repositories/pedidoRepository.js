import { PedidoEntregado } from "../../errors/PedidoEntregado.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import { TipoEstadoPedido } from "../../utils/enums.js";
import { Pedido } from "../entities/Pedido.js";
import { UsuarioRepositorio } from "./usuarioRepository.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { Usuario } from  "../entities/Usuario.js";
import fs from "node:fs/promises";

import path from "node:path";

export class PedidoRepository {
  static pedidoPath = path.join("data", "pedidos.json");

  async crear(pedido) {
    const pedidos = await this.buscarTodos();
    pedido.id = pedidos.length + 1;
    pedidos.push(pedido);
    fs.writeFile(PedidoRepository.pedidoPath, JSON.stringify(pedidos));
    return pedido;
  }

  async cancelarPedido(idPedido, usuario, motivo) {
  console.log("Entro a cancelar");
  const pedidos = await this.buscarTodos();

  const pedidoCancelado = pedidos.find((p) => String(p.id) === String(idPedido));
  console.log("Resultado del find:", pedidoCancelado);

  if (!pedidoCancelado) {
    console.log("El pedido no existe");
    const error = new PedidoNoExiste(idPedido);
    error.code = 404;
    throw error;
  }

  if (pedidoCancelado.estadoPedido === TipoEstadoPedido.ENVIADO) {
    const error = new PedidoEntregado(idPedido);
    error.code = 409;
    throw error;
  }

  pedidoCancelado.actualizarNuevoEstado(
    TipoEstadoPedido.CANCELADO,
    usuario,
    motivo,
  );

  await fs.writeFile(
  PedidoRepository.pedidoPath,
  JSON.stringify(pedidos.map(p => p.toJSON()), null, 2)
);


  return pedidoCancelado;
}


    async buscarPedido(idPedido){
        console.log("Entro a buscar " + idPedido)
        const pedidos = await this.buscarTodos()
        const pedidoBuscado = pedidos.find(p => String(p.id) === String(idPedido));

        if(!pedidoBuscado){
            throw new PedidoNoExiste(idPedido)
        }

    return pedidoBuscado;
  }

    async buscarTodos() {
        const data = await fs.readFile(PedidoRepository.pedidoPath, "utf-8");
        const dataObjects = JSON.parse(data);
        return await mapToPedidos(dataObjects);
    }


    async historialUser(idUser){
        const pedidos = await this.buscarTodos()
        const listaPedidos = pedidos.filter(p => String(p.comprador.id) === String(idUser));

        return listaPedidos
    }
}

async function mapToPedido(dataObject) {
  const itemsConProducto = dataObject.itemsPedidos.map(item => {
    const productoPlano = item.producto;
    const vendedorPlano = productoPlano.vendedor;

    const vendedor = new Usuario(
      vendedorPlano.id,
      vendedorPlano.nombre,
      vendedorPlano.email,
      vendedorPlano.telefono,
      vendedorPlano.tipo,
      new Date(vendedorPlano.fechaAlta)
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
      productoPlano.disponible
    );

    return new ItemPedido(producto, item.cantidad);
  });

  const compradorPlano = dataObject.comprador;
  const comprador = new Usuario(
    compradorPlano.id,
    compradorPlano.nombre,
    compradorPlano.email,
    compradorPlano.telefono,
    compradorPlano.tipo,
    new Date(compradorPlano.fechaAlta)
  );

  return new Pedido(
  String(dataObject.id),
  comprador,
  itemsConProducto,
  dataObject.moneda,
  dataObject.direccionDeEntrega,
  dataObject.estadoPedido,
  dataObject.fechaCreacion,
  dataObject.cambiosEstadoPedido ?? [],
  dataObject.notificaciones ?? []
);


}

async function mapToPedidos(dataObjects) {
  const pedidos = await Promise.all(dataObjects.map(mapToPedido));
  return pedidos;
}


const productoPath = path.join("data", "productos.json");
const usuarioRepo = new UsuarioRepositorio();

export async function cargarProductos() {
  const data = await fs.readFile(productoPath, "utf-8");
  const productosJSON = JSON.parse(data);

  return productosJSON.map(p => {
    const vendedor = p.vendedor;
    return new Producto(
      String(p.id),
      vendedor,
      p.titulo,
      p.descripcion,
      p.precio,
      p.categorias,
      p.moneda,
      p.stock,
      p.fotos,
      p.disponible
    );
  });
}


