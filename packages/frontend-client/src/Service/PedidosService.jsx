import pedido from '../Mockdata/pedido.json'

const getPedidos = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(pedido);
    }, 1000);
  });

const buscarPedidosDeUsuario = async (idUsuario) => {
  const pedidos = await getPedidos();

  // Filtra los pedidos cuyo comprador.id coincide con el idUsuario
  const pedidosDelUsuario = pedidos.filter(
    (p) => p.comprador.id === String(idUsuario)
  );

  return pedidosDelUsuario;
};

export { getPedidos, buscarPedidosDeUsuario };