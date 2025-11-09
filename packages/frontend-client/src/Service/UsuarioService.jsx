import usuarios from "../Mockdata/Usuarios.jsx"
import { TipoUsuario } from "../utils/enums.js"

//NOTA EZE IMPORTANTE: aca estoy usando el mock, pero a futuro no modifiquemas el nombre o los parametros de las funciones
// solo reemplacemos el mock por la backend

const getUserById = (idUser) => new Promise((resolve) => {
    setTimeout(()=>{
        const usuarioBuscado = usuarios.find((id) => parseInt(id) === parseInt(idUser))
        resolve(usuarioBuscado)
    }, 800)
})

const getUsers = () =>
  new Promise((resolve) => {
    setTimeout(() => {
        const usuariosMock = usuarios
      resolve(usuariosMock);
    }, 1000);
  });

/**
 * Verifica si ya existe un nombre de usuario
 */
const usernameYaExistente = async (newUserName) => {
  const listaUsuarios = await getUsers();
  return listaUsuarios.some(
    (u) => u.nombre.toLowerCase() === newUserName.toLowerCase()
  );
};

/**
 * Verifica si ya existe un email registrado
 */
const emailYaExistente = async (newEmail) => {
  const listaUsuarios = await getUsers();
  return listaUsuarios.some(
    (u) => u.email.toLowerCase() === newEmail.toLowerCase()
  );
};

/**
 * Verifica si ya existe un teléfono registrado
 */
const telefonoYaExistente = async (newTelefono) => {
  const listaUsuarios = await getUsers();
  return listaUsuarios.some((u) => u.telefono === String(newTelefono));
};

const creacionUsuario = async (nombre, email, password, telefono) => {
  const idGenerica = 12
  const nuevoUsuario = {id: idGenerica, nombre: String(nombre), telefono: parseInt(telefono), email: String(email), rol: TipoUsuario.COMPRADOR}
  return nuevoUsuario
}

export {
  getUserById,
  getUsers,
  usernameYaExistente,
  emailYaExistente,
  telefonoYaExistente,
  creacionUsuario
};