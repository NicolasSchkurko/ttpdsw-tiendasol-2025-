import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";
import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  idSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class PedidoService {
  constructor(
    pedidoRepository,
    usuarioRepository,
    productoRespository,
    notificacionRespository,
  ) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioRepository = usuarioRepository;
    this.productoRespository = productoRespository;
    this.notificacionRespository = notificacionRespository;
  }

  /**
   * Maneja la creación de un nuevo pedido.
   * @param {object} pedidoDTO - El Data Transfer Object con la información del pedido.
   * @returns {Promise<Pedido>} El pedido recién creado.
   */
  async crear(pedidoDTO) {
    const resultBody = crearPedidoSchema.safeParse(pedidoDTO);
    if (resultBody.error) {
      throw new ErrorDeValidacion("body");
    }
    const validatedData = resultBody.data;

    //  Buscar el objeto de usuario completo.
    const comprador = await this.usuarioRepository.buscarPorId(
      validatedData.compradorId,
    );

    // 2. Busca cada producto y crea los objetos ItemPedido.
    const itemsPedidos = await Promise.all(
      validatedData.items.map(async (item) => {
        const producto = await this.productoRespository.buscarPorId(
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
      validatedData.moneda,
      validatedData.direccionDeEntrega,
    );

    // Persistir el nuevo pedido.
    const pedido = await this.pedidoRepository.crear(nuevoPedido);

    await this.notificacionRespository.notificarPedidoCreado(
      pedido.vendedor,
      pedido.comprador,
      pedido.itemsPedidos,
      pedido.total,
      pedido.direccionDeEntrega,
    );

    return pedido;
  }

  /**
   * Orquesta la cancelacion de un pedido.
   * @param {object} cancelacionDTO - El DTO con la informacion para la cancelacion.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  async cancelar(pedidoId, cancelacionBody) {
    const resultId = idSchema.safeParse(pedidoId);
    if (resultId.error) throw new ErrorDeValidacion("params");

    const resultBody = cancelarPedidoSchema.safeParse(cancelacionBody);
    if (resultBody.error) throw new ErrorDeValidacion("body");

    const { usuarioId, motivo } = resultBody.data;

    // Validar que el usuario que cancela existe.
    const usuario = await this.usuarioRepository.buscarPorId(usuarioId);

    // El repositorio se encarga de la lógica de buscar y actualizar el pedido.
    const pedidoCancelado = await this.pedidoRepository.cancelarPedido(
      resultId.data,
      usuario,
      motivo,
    );

    await this.notificacionRespository.notificarPedidoCancelado(
      pedidoCancelado.vendedor,
      pedidoCancelado.comprador,
      pedidoCancelado,
    );

    return pedidoCancelado;
  }

  /**
   * Maneja el envío de un pedido.
   * @param {object} envioDTO - El DTO con la informacon para el envio.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "ENVIADO".
   */
  async enviar(pedidoId, envioBody) {
    const resultId = idSchema.safeParse(pedidoId);
    if (resultId.error) throw new ErrorDeValidacion("params");

    const resultBody = enviarPedidoSchema.safeParse(envioBody);
    if (resultBody.error) throw new ErrorDeValidacion("body");

    // Validar que el usuario que envía el pedido existe.
    const usuario = await this.usuarioRepository.buscarPorId(
      resultBody.data.usuarioId,
    );

    // El repositorio se encarga de la logica de negocio y actualización.
    const pedidoEnviado = await this.pedidoRepository.enviarPedido(
      resultId.data,
      usuario,
    );

    await this.notificacionRespository.notificarPedidoEnviado(
      pedidoEnviado.comprador,
      pedidoEnviado,
    );

    return pedidoEnviado;
  }

  /**
   * Busca un pedido por su ID.
   * @param {string} id - El ID del pedido.
   * @returns {Promise<Pedido>} El pedido encontrado.
   */
  async consultar(id) {
    const resultId = idSchema.safeParse(id);
    if (resultId.error) throw new ErrorDeValidacion("params");

    return this.pedidoRepository.buscarPedido(resultId.data);
  }

  /**
   * Busca todos los pedidos.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */
  async buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }
}
