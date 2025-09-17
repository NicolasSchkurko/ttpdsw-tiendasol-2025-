export class UsuarioNoExiste extends Error {
  constructor(usuario) {
    super();
    this.message = "El usuario: " + usuario + " no existe.";
  }
}
