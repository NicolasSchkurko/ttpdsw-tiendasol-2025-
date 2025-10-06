export class ErrorDeValidacionUser extends Error {
  constructor(razon) {
    super();
    this.message = razon;
  }
}

