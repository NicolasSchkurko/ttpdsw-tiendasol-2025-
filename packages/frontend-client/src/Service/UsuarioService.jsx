import usuarios from "../Mockdata/Usuarios"

//NOTA EZE IMPORTANTE: aca estoy usando el mock, pero a futuro no modifiquemas el nombre o los parametros de las funciones
// solo reemplacemos el mock por la backend

const getUserById = (idUser) => new Promise((resolve) => {
    setTimeout(()=>{
        const usuarioBuscado = usuarios.find((id) => parseInt(id) === parseInt(idUser))
        resolve(usuarioBuscado)
    }, 1000)
})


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
  return listaUsuarios.some((u) => u.telefono === newTelefono);
};

export {
  getUserById,
  getUsers,
  usernameYaExistente,
  emailYaExistente,
  telefonoYaExistente,
};