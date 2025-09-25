export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  async crear(req, res) {
    try {
      const producto = await this.productoService.crear(req.body);
      res.status(201).json(producto);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async buscarPorId(req, res) {
    try {
      const producto = await this.productoService.buscarPorId(req.params.id);
      res.json(producto);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async buscarTodos(req, res) {
    try {
      const productos = await this.productoService.buscarTodos();
      res.json(productos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}