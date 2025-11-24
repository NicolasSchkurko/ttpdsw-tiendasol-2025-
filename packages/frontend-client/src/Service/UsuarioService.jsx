import axios from "axios";
// ELIMINADO: import usuarios from "../Mockdata/Usuarios.jsx"; 

// 1. AHORA ESTA FUNCIÓN PIDE A LA API REAL
const getUserById = async (idUser) => {
  try {
    const response = await axios.get(`http://localhost:3000/api/usuarios/${idUser}`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener usuario por ID:", error);
    return null;
  }
};

const getUsers = () =>
  new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/usuarios");
        resolve(response.data.items);
      } catch (error) {
        reject(error);
      }
    }, 1000);
  });

const loginUsuario = async (email, password) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/usuarios/login",
      {
        email,
        password,
      },
    );

    return response.data; 
  } catch (error) {
    return null; 
  }
};

const creacionUsuario = async (nombre, email, password, telefono, tipo) => {
  try {
    // Quitamos el setTimeout artificial si quieres que sea rápido
    const response = await axios.post("http://localhost:3000/api/usuarios", {
      nombre,
      password,
      email,
      telefono,
      tipo,
    });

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

const usernameYaExistente = async (newUserName) => {
  const listaUsuarios = await getUsers();
  // Asegúrate de que listaUsuarios sea un array antes de usar .some
  if (!Array.isArray(listaUsuarios)) return false;
  
  return listaUsuarios.some(
    (u) => u.nombre.toLowerCase() === newUserName.toLowerCase(),
  );
};

const emailYaExistente = async (newEmail) => {
  const listaUsuarios = await getUsers();
  if (!Array.isArray(listaUsuarios)) return false;

  return listaUsuarios.some(
    (u) => u.email.toLowerCase() === newEmail.toLowerCase(),
  );
};

const telefonoYaExistente = async (newTelefono) => {
  const listaUsuarios = await getUsers();
  if (!Array.isArray(listaUsuarios)) return false;

  return listaUsuarios.some((u) => u.telefono === String(newTelefono));
};

export {
  getUserById,
  getUsers,
  usernameYaExistente,
  emailYaExistente,
  telefonoYaExistente,
  creacionUsuario,
  loginUsuario,
};