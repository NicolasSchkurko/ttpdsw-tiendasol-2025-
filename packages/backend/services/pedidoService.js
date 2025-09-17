import { Pedido } from "../models/entities/Pedido.js";
import { UsuarioRepositorio } from "../models/repositories/usuarioRepository.js";

export class PedidoService{
    constructor(pedidoRepository){
        this.pedidoRepository = pedidoRepository
    }

    crear(nuevoPedidoJSON){
        const nuevoPedido = new Pedido(
            nuevoPedidoJSON.comprador,
            nuevoPedidoJSON.itemsPedidos,
            nuevoPedidoJSON.moneda,
            nuevoPedidoJSON.direccionDeEntrega,
        )
        // Validar existencia del usuario
        const usuario =  nuevoPedidoJSON.comprador
        usuarioRepository.buscarUsuario(usuario);
        
        return this.pedidoRepository.crear(nuevoPedido)
    }

    consultar(id){// esperamos algo como { id: 1 }
        const pedido = this.pedidoRepository.buscarPedido(id)
        return pedido
    }

    buscarTodos(){
        return this.pedidoRepository.buscarTodos()
    }

    cancelar(cancelacionPedidoJSON){
        //valido que el pedido exista --> hay que buscar otra forma
        let pedido = this.pedidoRepository.buscarPedido(cancelacionPedidoJSON.pedido)
        // Validar existencia del usuario
        const usuario = cancelacionPedidoJSON.usuario
        usuarioRepository.buscarUsuario(usuario);
        const motivo = cancelacionPedidoJSON.motivo
        pedido = this.pedidoRepository.cancelarPedido(pedido.id, usuario, motivo)
        return pedido
    }

    buscarLista(idUsuario){
        console.log("service")
        // Validar existencia del usuario
        usuarioRepository.buscarUsuario(idUsuario);
        // Si existe, buscar sus pedidos
        return this.pedidoRepository.historialUser(idUsuario);

    }
}

const usuarioRepository = new UsuarioRepositorio()