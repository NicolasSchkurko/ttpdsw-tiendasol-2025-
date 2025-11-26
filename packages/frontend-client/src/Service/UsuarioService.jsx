import axios from "axios";
import { API_URL } from "../config"; // <--- Importamos la configuración segura

// 1. AHORA ESTA FUNCIÓN PIDE A LA API REAL
const getUserById = async (idUser) => {
  try {
    const response = await axios.get(`${API_URL}/usuarios/${idUser}`);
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
        const response = await axios.get(`${API_URL}/usuarios`);
        resolve(response.data.items);
      } catch (error) {
        reject(error);
      }
    }, 1000);
  });

const loginUsuario = async (email, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/usuarios/login`,
      {
        email,
        password,
      }
    );

    return response.data;
  } catch (error) {
    return null;
  }
};

const creacionUsuario = async (nombre, email, password, telefono, tipo) => {
  try {
    const response = await axios.post(`${API_URL}/usuarios`, {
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
  if (!Array.isArray(listaUsuarios)) return false;

  return listaUsuarios.some(
    (u) => u.nombre.toLowerCase() === newUserName.toLowerCase()
  );
};

const emailYaExistente = async (newEmail) => {
  const listaUsuarios = await getUsers();
  if (!Array.isArray(listaUsuarios)) return false;

  return listaUsuarios.some(
    (u) => u.email.toLowerCase() === newEmail.toLowerCase()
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