import { Pedido } from "../models/entities/Pedido.js";
import { UsuarioRepositorio } from "../models/repositories/usuarioRepository.js";
import { Usuario } from "../models/entities/Usuario.js";
import { cargarProductos } from "../models/repositories/pedidoRepository.js";
import { Producto } from "../models/entities/Producto.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";

export class PedidoService {
  constructor(pedidoRepository) {
    this.pedidoRepository = pedidoRepository;
  }

  async crear(nuevoPedidoJSON) {
  // Paso 2: Reconstruir el comprador como instancia de Usuario
    const compradorPlano = nuevoPedidoJSON.comprador;
    const comprador = new Usuario(
      compradorPlano.id,
      compradorPlano.nombre,
      compradorPlano.email,
      compradorPlano.telefono,
      compradorPlano.tipo,
      new Date(compradorPlano.fechaAlta)
    );

  // Paso 3: Cargar productos desde archivo
    const productos = await cargarProductos(); // Usa el mismo método que ya tenés

  // Paso 4: Reconstruir cada ItemPedido con Producto instanciado
    const itemsPedidos = nuevoPedidoJSON.itemsPedidos.map(item => {
    const productoPlano = item.producto;
    const vendedorPlano = productoPlano.vendedor;

    const vendedor = new Usuario(
      vendedorPlano.id,
      vendedorPlano.nombre,
      vendedorPlano.email,
      vendedorPlano.telefono,
      vendedorPlano.tipo,
      new Date(vendedorPlano.fechaAlta)
    );

    const producto = new Producto(
      productoPlano.id,
      vendedor,
      productoPlano.titulo,
      productoPlano.descripcion,
      productoPlano.precioUnitario,
      productoPlano.categorias,
      productoPlano.moneda,
      productoPlano.stock,
      productoPlano.fotos,
      productoPlano.disponible
    );

    return new ItemPedido(producto, item.cantidad);
  });

  // Paso 5: Crear instancia de Pedido
  const nuevoPedido = new Pedido(
    nuevoPedidoJSON.id, // puede ser undefined si lo asignás en el repo
    comprador,
    itemsPedidos,
    nuevoPedidoJSON.moneda,
    nuevoPedidoJSON.direccionDeEntrega
  );

  // Paso 6: Guardar el pedido
  return await this.pedidoRepository.crear(nuevoPedido);
}

    async consultar(id) {
        return await this.pedidoRepository.buscarPedido(id);
    }


  buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }

  cancelar(cancelacionPedidoJSON) {
    //valido que el pedido exista --> hay que buscar otra forma
    let pedido = this.pedidoRepository.buscarPedido(
      cancelacionPedidoJSON.pedido,
    );
    // Validar existencia del usuario
    const usuario = cancelacionPedidoJSON.usuario;
    usuarioRepository.buscarUsuario(usuario);
    const motivo = cancelacionPedidoJSON.motivo;
    pedido = this.pedidoRepository.cancelarPedido(pedido.id, usuario, motivo);
    return pedido;
  }

  buscarLista(idUsuario) {
    console.log("service " + idUsuario);
    // Validar existencia del usuario
    usuarioRepository.buscarUsuario(idUsuario);
    // Si existe, buscar sus pedidos
    return this.pedidoRepository.historialUser(idUsuario);
  }
}

const usuarioRepository = new UsuarioRepositorio();
