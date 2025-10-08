export class ErrorDeValidacion extends Error {
  constructor(lugar) {
    super();
    this.message = "Error de validación de la petición, lugar: " + lugar;
  }
}
