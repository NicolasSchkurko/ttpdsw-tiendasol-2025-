/*
Casos a testear:
- ✅ Pedido válido → status 201 + JSON del pedido
- ❌ Pedido inválido → status 400 + errores de validación
- ❌ Error interno → next(error) llamado
🔹 cancelar(req, res, next)
Casos a testear:
- ✅ Cancelación válida → status 200 + JSON del pedido cancelado
- ❌ Body inválido → status 400 + errores
- ❌ Error interno → next(error) llamado
🔹 buscarHistorialUser(req, res, next)
Casos a testear:
- ✅ ID válido → status 200 + lista de pedidos
- ❌ ID inválido → status 400
- ❌ Error interno → next(error) llamado
🔹 consultar(req, res, next)
Casos a testear:
- ✅ ID válido → status 200 + pedido
- ❌ ID inválido → status 400
- ❌ Error interno → next(error) llamado
🔹 buscarTodos(req, res)
Casos a testear:
- ✅ Devuelve lista de pedidos → status 200
- ❌ Error interno (opcional si querés robustecerlo)
*/

test("test inicial", () => {
  expect(true).toBe(true);
});
