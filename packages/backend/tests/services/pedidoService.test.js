/*
1. crear(nuevoPedidoJSON)
- Reconstruye instancias (Usuario, Producto, ItemPedido, Pedido)
- Llama a pedidoRepository.crear(...)
- Usa cargarProductos() (requiere mock)
2. consultar(id)
- Llama a pedidoRepository.buscarPedido(id)
3. buscarTodos()
- Llama a pedidoRepository.buscarTodos()
4. cancelar(cancelacionPedidoJSON)
- Llama a buscarPedido(...) y buscarUsuario(...)
- Llama a cancelarPedido(...)
- Devuelve el pedido cancelado
5. buscarLista(idUsuario)
- Llama a buscarUsuario(...)
- Llama a historialUser(...)
*/

test("test inicial", () => {
  expect(true).toBe(true);
});
