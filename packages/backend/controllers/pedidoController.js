import { pedidoSchema, cambioEstadoPedidoSchema, usuarioSchema } from "../utils/Schemas.js";
import {TipoEstadoPedido} from "../utils/enums.js"

class PedidoController {
    constructor(pedidoService) {
        this.pedidoService = pedidoService
    }

    crear(req, res) {
        const body = req.body
        const resultBody = pedidoSchema.safeParse(body)

        if(resultBody.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        const nuevoPedido = this.pedidoService.crear(resultBody.data);
        res.status(201).json(nuevoPedido);
    }

    consultar(req, res){
        const body = req.body
        const resultBody = pedidoSchema.safeParse(body)

        if(resultBody.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        try{
            const pedido = this.pedidoService.consultar(resultBody.data)
            res.status(200).json(pedido)
        }catch(error){
            res.status(404).json({error: error.message})
        }
    
    }

    cancelar(req, res){
        const body = req.body
        const resultBody = cambioEstadoPedidoSchema.safeParse(body)

        if(resultBody.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        if (resultBody.data.estado !== TipoEstadoPedido.CANCELADO) {
            return res.status(400).json({ error: "El estado debe ser CANCELADO para cancelar un pedido" })
        }

        try{
            const pedidoCancelado = this.pedidoService.cancelar(resultBody.data)
            res.status(200).json(pedidoCancelado)

        } catch(error){
            res.status(error.code).json({ error: error.message});
        }
        

    }

    buscarHistorialUser(req, res){
        const body = req.body
        const resultBody = usuarioSchema.safeParse(body)

        if(resultBody.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        const listaPedido = this.pedidoService.buscarLista(resultBody.data)

        res.status(200).json(listaPedido)
    }
    
}

export {PedidoController}