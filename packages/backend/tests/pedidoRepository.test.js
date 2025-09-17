/*
✅ Métodos a testear
1. crear(pedido)
- Asigna ID automáticamente
- Guarda el pedido en el archivo
- Devuelve el pedido creado
2. cancelarPedido(idPedido, usuario, motivo)
- Busca el pedido
- Valida si existe
- Valida si ya fue enviado
- Actualiza estado y guarda
- Devuelve el pedido cancelado
3. buscarPedido(id)
- Devuelve el pedido si existe
- Lanza PedidoNoExiste si no
4. buscarTodos()
- Lee y reconstruye todos los pedidos
5. historialUser(idUser)
- Filtra pedidos por comprador
*/

test("test inicial", () => {
  expect(true).toBe(true);
});
