const bd = require("../config/bd");

class UsuarioService {

    static async crearUsuario(nombre, tipo, contraseña, id) {

        if (tipo === "Profesor") {
            await bd.query(
                "INSERT INTO profesor (id, nombre, contraseña, telefono, area) VALUES (?,?,?,?,?)",
                [id, nombre, contraseña, null, null]
            );

            return { mensaje: "Profesor creado correctamente" };
        }

        if (tipo === "Estudiante") {
            await bd.query(
                "INSERT INTO estudiante (id, nombre, contraseña, telefono, semestre) VALUES (?,?,?,?,?)",
                [id, nombre, contraseña, null, null]
            );

            return { mensaje: "Estudiante creado correctamente" };
        }

        return { error: "Tipo de usuario inválido (use Profesor o Estudiante)" };
    }
}

module.exports = UsuarioService;
