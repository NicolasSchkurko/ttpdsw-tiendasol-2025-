import { pedidoSchema } from "../utils/Schemas.js";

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
        
        const pedido = this.pedidoService.consultar(resultBody.data)

        if(!pedido){
            return res.status(404).json({error: "Pedido no encontrado o no existe"})
        }

        res.status(200).json(pedido)
    }
    
}

export {PedidoController}