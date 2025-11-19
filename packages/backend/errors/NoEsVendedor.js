export class NoEsVendedor extends Error {
  constructor(id) {
    super();
    this.message = "El usuario del id: " + id + " no es un vendedor.";
  }
}
