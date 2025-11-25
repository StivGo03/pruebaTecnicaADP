const bd = require("../config/bd");

class ProfesorService {

    static async login(id, contraseña) {
        const [rows] = await bd.query(
            "SELECT * FROM profesor WHERE id = ? AND contraseña = ?",
            [id, contraseña]
        );
        return rows;
    }

    static async asignarMateria(nombre, idProfesor, creditos) {
        await bd.query(
            "INSERT INTO materia (nombre, idProfesor, creditos) VALUES (?,?,?)",
            [nombre, idProfesor, creditos]
        );
        return { mensaje: "Materia asignada correctamente" };
    }

    static async verEstudiantesMateria(idProfesor) {
        const [rows] = await bd.query(
            `SELECT estudiante.*, materia.nombre AS materia
             FROM inscripcion
             INNER JOIN estudiante ON inscripcion.idEstudiante = estudiante.id
             INNER JOIN materia ON inscripcion.idMateria = materia.id
             WHERE materia.idProfesor = ?`,
            [idProfesor]
        );
        return rows;
    }
}

module.exports = ProfesorService;
