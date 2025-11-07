import usuarios from "../Mockdata/Usuarios"

const getUserById = (idUser) => new Promise((resolve) => {
    setTimeout(()=>{
        const usuarioBuscado = usuarios.find((id) => parseInt(id) === parseInt(idUser))
        resolve(usuarioBuscado)
    }, 1000)
})