import axios from "axios"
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
  new Promise((resolve, reject) => {
    setTimeout(async () => {
      try{
        const response = await axios.get("http://localhost:3000/api/usuarios");
        resolve(response.data.items)
      }catch(error){
        reject(error)
      }
    }, 1000);
  });

const verificarUsuario = async (nombreUsuario, contrasena) => {
  try {
    const listaUsuarios = await getUsers(); // obtiene usuarios desde el backend

    const usuarioEncontrado = listaUsuarios.find(
      (u) =>
        u.nombre.toLowerCase() === nombreUsuario.toLowerCase() &&
        u.password === contrasena
    );

    return usuarioEncontrado || null;
  } catch (error) {
    console.error("Error al verificar usuario:", error);
    return null;
  }
};

const creacionUsuario = async (nombre, email, password, telefono, tipo = "comprador") => {
  try {
    // Simula una pequeña demora (opcional)
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Envío al backend
    const response = await axios.post("http://localhost:3000/api/usuarios", {
      nombre,
      email,
      password,
      telefono,
      tipo,
    });

    // El backend devuelve algo así:
    // { message: "Usuario creado correctamente.", usuarioId: "6" }

    console.log(response.data.message); // ✅ "Usuario creado correctamente."
    console.log("ID del usuario:", response.data.usuarioId);

    // Retornamos el ID o el objeto completo según necesites
    return {
      id: response.data.usuarioId,
      message: response.data.message,
    };
  } catch (error) {
    const mensaje =
      error.response?.data?.message ||
      error.message ||
      "Error desconocido al crear usuario.";
    throw new Error(mensaje);
  }
};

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


export {
  getUserById,
  getUsers,
  usernameYaExistente,
  emailYaExistente,
  telefonoYaExistente,
  creacionUsuario,
  verificarUsuario
};