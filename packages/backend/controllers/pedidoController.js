import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  idSchema,
} from "../utils/Schemas.js";
import { ProductoNoExiste } from "../errors/ProductoNoExiste.js";
import { UsuarioNoExiste } from "../errors/UsuarioNoExiste.js";

class PedidoController {
  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  /**
   * Responde con 201 (Created) si tiene éxito.
   * Responde con 400 (Bad Request) si la validación del body falla.
   */
  async crear(req, res, next) {
    const resultBody = crearPedidoSchema.safeParse(req.body);

    if (resultBody.error) {
      return res.status(400).json({
        message: "Error de validación en los datos de entrada.",
        errors: resultBody.error.issues,
      });
    }

    try {
      const nuevoPedido = await this.pedidoService.crear(resultBody.data);
      res.status(201).json({
        message: "Pedido creado exitosamente.",
        pedidoId: nuevoPedido.id,
      });
    } catch (error) {
      next(error); // Pasa el error al middleware 
    }
  }

  /**
   * Maneja la cancelación de un pedido.
   * Responde con 200 (OK) si tiene éxito.
   * Responde con 400 (Bad Request) si la validación del body/params falla.
   */
  async cancelar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);
    if (resultId.error) {
      return res.status(400).json({
        message: "El ID del pedido en la URL no es válido.",
        errors: resultId.error.issues,
      });
    }
    const { usuarioId, motivo } = req.body;
    if (!usuarioId) {
      return res
        .status(400)
        .json({ message: "Falta el 'usuarioId' en el body." });
    }

    try {
      const dto = {
        pedidoId: resultId.data,
        usuarioId,
        motivo,
      };
      const pedidoCancelado = await this.pedidoService.cancelar(dto);
      res.status(200).json({
        message: "Pedido cancelado exitosamente.",
        pedidoId: pedidoCancelado.id,
        nuevoEstado: pedidoCancelado.estadoPedido,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Maneja la búsqueda de pedidos de un usuario.
   * Responde con 200 (OK).
   * Responde con 400 (Bad Request) si el ID de usuario no es válido.
   */
  async buscarPorUsuarioId(req, res, next) {
    const resultId = idSchema.safeParse(req.params.usuarioId);

    if (resultId.error) {
      return res.status(400).json({
        message: "El ID del usuario en la URL no es válido.",
        errors: resultId.error.issues,
      });
    }

    try {
      const listaPedidos = await this.pedidoService.buscarListaPorUsuario(
        resultId.data,
      );
      res.status(200).json(listaPedidos);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Maneja la consulta de un pedido por su ID.
   * Responde con 200 (OK) si lo encuentra.
   * Responde con 404 (Not Found) si no existe (manejado por el errorHandler).
   */
  async consultar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);

    if (resultId.error) {
      return res.status(400).json({
        message: "El ID del pedido en la URL no es válido.",
        errors: resultId.error.issues,
      });
    }

    try {
      const pedido = await this.pedidoService.consultar(resultId.data);
      res.status(200).json(pedido);
    } catch (error) {
      // Si el error es PedidoNoExiste, el errorHandler lo convertirá en un 404.
      next(error);
    }
  }

  /**
   * Maneja la búsqueda de todos los pedidos.
   * Responde siempre con 200 (OK).
   */
  async buscarTodos(req, res, next) {
    try {
      const pedidos = await this.pedidoService.buscarTodos();
      res.status(200).json(pedidos);
    } catch (error) {
      next(error);
    }
  }
}



export { PedidoController };
