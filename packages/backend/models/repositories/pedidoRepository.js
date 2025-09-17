import { PedidoEntregado } from "../../errors/PedidoEntregado.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import {TipoEstadoPedido} from "../../utils/enums.js"
import { Pedido } from "../entities/Pedido.js";
import { UsuarioRepositorio } from "./usuarioRepository.js";
import { Producto } from "../entities/Producto.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import fs from "node:fs/promises";

import path from "node:path";

export class PedidoRepository {
    static pedidoPath = path.join("data", "pedidos.json");

    async crear(pedido) {
        const pedidos = await this.buscarTodos()
        pedido.id = pedidos.length+1;
        pedidos.push(pedido);
        fs.writeFile(PedidoRepository.pedidoPath, JSON.stringify(pedidos))
        return pedido;
    }

    async cancelarPedido(idPedido, usuario, motivo){
        console.log("Entro a cancelar")
        const pedidos = await this.buscarTodos()
        const pedidoCancelado = pedidos.find(p => p.id === idPedido)

        if (!pedidoCancelado) {
            console.log("El pedido no existe")
            const error = new PedidoNoExiste(idPedido)
            error.code = 404
            throw error
        }
        if(pedidoCancelado.estadoPedido === TipoEstadoPedido.ENVIADO){
            const error = new PedidoEntregado(idPedido)
            error.code = 409
            throw error
        }

        pedidoCancelado.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo)
        await fs.writeFile(PedidoRepository.pedidoPath, JSON.stringify(pedidos, null, 2));
        return pedidoCancelado 
    }

    async buscarPedido(idPedido){
        console.log("Entro a buscar " + idPedido)
        const pedidos = await this.buscarTodos()
        const pedidoBuscado = pedidos.find(p => String(p.id) === String(idPedido));

        if(!pedidoBuscado){
            throw new PedidoNoExiste(idPedido)
        }

        return pedidoBuscado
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
  const productos = await cargarProductos();

  const itemsConProducto = dataObject.itemsPedidos.map(item => {
    const producto = productos.find(p => p.id === String(item.productoId));
    if (!producto) throw new Error(`Producto con ID ${item.productoId} no encontrado`);
    return new ItemPedido(producto, item.cantidad);
  });

  return new Pedido(
    dataObject.id,
    dataObject.comprador,
    itemsConProducto,
    dataObject.moneda,
    dataObject.direccionDeEntrega
  );
}


async function mapToPedidos(dataObjects) {
  const pedidos = await Promise.all(dataObjects.map(mapToPedido));
  return pedidos;
}


const productoPath = path.join("data", "productos.json");
const usuarioRepo = new UsuarioRepositorio();

async function cargarProductos() {
  const data = await fs.readFile(productoPath, "utf-8");
  const productosJSON = JSON.parse(data);

  return productosJSON.map(p => {
    const vendedor = p.vendedor; // ✅ ya es un objeto completo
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


