class DireccionEntrega {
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
    this.calle = calle;
    this.altura = altura;
    this.piso = piso;
    this.departamento = departamento;
    this.codigoPostal = codigoPostal;
    this.ciudad = ciudad;
    this.provincia = provincia;
    this.pais = pais;
    this.lat = lat;
    this.lon = lon;
  }
}

export { DireccionEntrega };
