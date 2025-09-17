import { PedidoEntregado } from "../../errors/PedidoEntregado.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";
import {TipoEstadoPedido} from "../../utils/enums.js"
import { Pedido } from "../entities/Pedido.js";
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
        const pedidoBuscado = pedidos.find(p => p.id === idPedido)

        if(!pedidoBuscado){
            throw new PedidoNoExiste(idPedido)
        }

        return pedidoBuscado
    }

    async buscarTodos(){
        const data = await fs.readFile(PedidoRepository.pedidoPath, "utf-8");
        const dataObjects = JSON.parse(data);
        return mapToPedidos(dataObjects);

    }

    async historialUser(idUser){
        const pedidos = await this.buscarTodos()
        const listaPedidos = pedidos.filter(p => p.comprador.id === idUser)
        return listaPedidos
    }
}

function mapToPedido(dataObject) {
  const { id, comprador, itemsPedidos, moneda, direccionDeEntrega } = dataObject;
  const aloj = new Pedido(id, comprador, itemsPedidos, moneda, direccionDeEntrega);
  aloj.id = dataObject.id;
  return aloj;
}

function mapToPedidos(dataObjects) {
  return dataObjects.map(mapToPedido);
}