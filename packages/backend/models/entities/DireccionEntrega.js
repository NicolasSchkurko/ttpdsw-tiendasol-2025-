export default class DireccionEntrega {
  /**
   * @param {String} calle
   * @param {String} altura
   * @param {String} piso
   * @param {String} departamento
   * @param {String} codigoPostal
   * @param {String} ciudad
   * @param {String} provincia
   * @param {String} pais
   * @param {String} lat
   * @param {String} lon
   */

  #calle;
  #altura;
  #piso;
  #departamento;
  #codigoPostal;
  #ciudad;
  #provincia;
  #pais;
  #lat;
  #lon;

  constructor(
    calle,
    altura,
    piso,
    departamento,
    codigoPostal,
    ciudad,
    provincia,
    pais,
    lat,
    lon,
  ) {
    this.#calle = calle;
    this.#altura = altura;
    this.#piso = piso;
    this.#departamento = departamento;
    this.#codigoPostal = codigoPostal;
    this.#ciudad = ciudad;
    this.#provincia = provincia;
    this.#pais = pais;
    this.#lat = lat;
    this.#lon = lon;
  }

  get calle() {
    return this.#calle;
  }
  get altura() {
    return this.#altura;
  }
  get piso() {
    return this.#piso;
  }
  get departamento() {
    return this.#departamento;
  }
  get codigoPostal() {
    return this.#codigoPostal;
  }
  get ciudad() {
    return this.#ciudad;
  }
  get provincia() {
    return this.#provincia;
  }
  get pais() {
    return this.#pais;
  }
  get lat() {
    return this.#lat;
  }
  get lon() {
    return this.#lon;
  }
}
