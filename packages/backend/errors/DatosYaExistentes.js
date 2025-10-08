export class DatosYaExistentes extends Error {
  constructor() {
    super();
    this.message = "EMAIL o TELEFONO ya estan ingresados";
  }
}
