export class ErrorDeNegocio extends Error {
  constructor(message) {
    super(message);
    this.name = "ErrorDeNegocio";
  }
}
