export class ProductoService {
  constructor(productoRepository) {
    this.productoRepository = productoRepository;
  }

  async crear(productoDTO) {
    // Lógica para crear producto
    return await this.productoRepository.crear(productoDTO);
  }

  async buscarPorId(id) {
    return await this.productoRepository.buscarProducto(id);
  }

  async buscarTodos() {
    return await this.productoRepository.buscarTodos();
  }
}