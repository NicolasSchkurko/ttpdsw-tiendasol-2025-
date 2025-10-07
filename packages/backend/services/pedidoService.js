import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";
import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  idParamSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class PedidoService {
  constructor(
    pedidoRepository,
    usuarioService,
    productoRepository, // Se usa para buscar productos al crear items
    notificacionService,
  ) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioService = usuarioService;
    this.productoRepository = productoRepository;
    this.notificacionService = notificacionService;
  }

  /**
   * Valida los datos de la request, crea las entidades y maneja la creación de un nuevo pedido.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Pedido>} El pedido recién creado.
   */
  async crear(req) {
    const resultBody = crearPedidoSchema.safeParse(req.body);
    if (resultBody.error) {
      throw new ErrorDeValidacion("body", resultBody.error.errors);
    }
    const pedidoDto = resultBody.data;

    // 1. Buscar el objeto de usuario completo.
    const comprador = await this.usuarioService.buscarUsuarioPorId(
      pedidoDto.compradorId,
    );

    // 2. Busca cada producto y crea los objetos ItemPedido.
    const itemsPedidos = await Promise.all(
      pedidoDto.items.map(async (item) => {
        const producto = await this.productoRepository.buscarProducto(
          item.productoId,
        );
        return new ItemPedido(producto, item.cantidad);
      }),
    );

    // 3. Crea la entidad Pedido con los objetos completos.
    const nuevoPedido = new Pedido(
      null, // El ID se asigna en el repositorio.
      comprador,
      itemsPedidos,
      pedidoDto.moneda,
      pedidoDto.direccionDeEntrega,
    );

    // 4. Persistir el nuevo pedido.
    const pedidoCreado = await this.pedidoRepository.crear(nuevoPedido);

    // 5. Notificar al vendedor sobre el nuevo pedido.
    await this.notificacionService.notificarPedidoCreado({
        vendedor: pedidoCreado.vendedor,
        comprador: pedidoCreado.comprador,
        items: pedidoCreado.itemsPedidos,
        total: pedidoCreado.total,
        direccion: pedidoCreado.direccionDeEntrega,
      });

    return pedidoCreado;
  }

  /**
   * Valida los datos y orquesta la cancelación de un pedido.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  async cancelar(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = cancelarPedidoSchema.safeParse(req.body);
    if (resultBody.error) throw new ErrorDeValidacion("body", resultBody.error.errors);

    const { id: pedidoId } = resultParams.data;
    const { usuarioId, motivo } = resultBody.data;

    // Validar que el usuario que cancela existe.
    const usuario = await this.usuarioService.buscarUsuarioPorId(usuarioId);

    // El repositorio se encarga de la lógica de buscar y actualizar el pedido.
    return await this.pedidoRepository.cancelarPedido(
      pedidoId,
      usuario,
      motivo,
    );
  }

  /**
   * Valida los datos y maneja el envío de un pedido.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "ENVIADO".
   */
  async enviar(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = enviarPedidoSchema.safeParse(req.body);
    if (resultBody.error) throw new ErrorDeValidacion("body", resultBody.error.errors);
    
    const { id: pedidoId } = resultParams.data;
    const { usuarioId } = resultBody.data;

    // Validar que el usuario que envía el pedido existe.
    const usuario = await this.usuarioService.buscarUsuarioPorId(
      usuarioId,
    );

    // El repositorio se encarga de la logica de negocio y actualización.
    return await this.pedidoRepository.enviarPedido(
      pedidoId,
      usuario,
    );
  }

  /**
   * Valida el ID y busca un pedido.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Pedido>} El pedido encontrado.
   */
  async consultar(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) throw new ErrorDeValidacion("params", resultParams.error.errors);

    const { id } = resultParams.data;
    return this.pedidoRepository.buscarPedido(id);
  }

  /**
   * Busca todos los pedidos.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */
  async buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }
}

