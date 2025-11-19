class Usuario {
  /**
   *
   * @param {String} id
   * @param {String} nombre
   * @param {String} email
   * @param {String} telefono
   * @param {TipoUsuario} tipo // ENUM
   * @param {Date} fechaAlta
   */
  id;
  nombre;
  password;
  email;
  telefono;
  tipo;
  fechaAlta;

  constructor(id, nombre, email, telefono, tipo, password = null, fechaAlta) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
    this.tipo = tipo;
    this.password = password;
    this.fechaAlta = fechaAlta;
  }

  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      email: this.email,
      telefono: this.telefono,
      tipo: this.tipo,
      password: this.password,
      fechaAlta: this.fechaAlta,
    };
  }
  
}

export { Usuario };
