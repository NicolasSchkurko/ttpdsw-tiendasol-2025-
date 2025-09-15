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
    
}

export {PedidoController}