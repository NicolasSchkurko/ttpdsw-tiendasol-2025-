export class CredencialesInvalidas extends Error {
  constructor(message) {
    super(message || "Credenciales inválidas");
    this.name = "CredencialesInvalidas";
  }
}