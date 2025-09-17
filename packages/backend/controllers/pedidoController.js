import { pedidoSchema, cambioEstadoPedidoSchema, usuarioSchema, idTransform } from "../utils/Schemas.js";
import {TipoEstadoPedido} from "../utils/enums.js"
import {PedidoNoExiste} from "../errors/PedidoNoExiste.js" 
import { UsuarioNoExiste } from "../errors/UsuarioNoExiste.js";

class PedidoController {
    constructor(pedidoService) {
        this.pedidoService = pedidoService
    }

    crear(req, res, next) {
        const body = req.body
        const resultBody = pedidoSchema.safeParse(body)

        if(resultBody.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        try{
            const nuevoPedido = this.pedidoService.crear(resultBody.data);
            res.status(201).json(nuevoPedido);
        } catch (error){
            next(error);
        }
    }

    cancelar(req, res, next){
        console.log("Entro aqui")
        const resultBody = cambioEstadoPedidoSchema.safeParse(req.body)

        if (resultBody.error) {
            res.status(400).json(resultBody.error.issues);
            return;
        }

        try{
            const pedidoCancelado = this.pedidoService.cancelar(resultBody.data)
            res.status(200).json(pedidoCancelado)

        } catch(error){
            //hay que agregar si el usuario es el equivoco
            next(error);
        }
    }

    async buscarHistorialUser(req, res, next) {
        console.log("controller");
        const resultId = idTransform.safeParse(req.params.usuario);
        if (resultId.error) {
            res.status(400).json(resultId.error.issues);
            return;
        }
        try {
            const listaPedido = await this.pedidoService.buscarLista(resultId.data);
            res.status(200).json(listaPedido);
        } catch (error) {
            next(error);
        }
    }

    async consultar(req, res, next) {
        const resultId = idTransform.safeParse(req.params.id);
        if (resultId.error) {
            res.status(400).json(resultId.error.issues);
            return;
        }
        try {
            const pedido = await this.pedidoService.consultar(resultId.data);
            res.status(200).json(pedido);
        } catch (error) {
            next(error);
        }
    }


    async buscarTodos(req, res){
    const pedidos = await this.pedidoService.buscarTodos()
    res.status(200).json(pedidos)
}

}

export {PedidoController}