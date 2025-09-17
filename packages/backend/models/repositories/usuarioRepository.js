import fs from "node:fs/promises";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";
import path from "node:path";
import { Usuario } from "../entities/Usuario.js";

export class UsuarioRepositorio {
    static usuarioPath = path.join("data", "usuarios.json");

   async  crear(usuario) {
        const usuarios = await this.buscarTodos()
        usuario.id = usuarios.length+1;
        usuarios.push(usuario);
        fs.writeFile(UsuarioRepositorio.usuarioPath, JSON.stringify(usuarios))
        return usuario;
    }

    async buscarUsuario(id){
        console.log(`En repository`);
        const usuarios = await this.buscarTodos()
        const usuarioBuscado = usuarios.find(p => p.id === id)

        if(!usuarioBuscado){
            throw new UsuarioNoExiste(id)
        }

        return usuarioBuscado
    }

    async buscarTodos(){
        const data = await fs.readFile(UsuarioRepositorio.usuarioPath, "utf-8");
        const dataObjects = JSON.parse(data);
        return mapToUsuarios(dataObjects);

    }
}

function mapToUsuario(dataObject) {
  const { id, nombre, email, telefono, tipo, fechaAlta } = dataObject;
  const aloj = new Usuario(id, nombre, email, telefono, tipo, fechaAlta);
  aloj.id = dataObject.id;
  return aloj;
}

function mapToUsuarios(dataObjects) {
  return dataObjects.map(mapToUsuario);
}