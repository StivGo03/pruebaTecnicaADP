const bd = require("../config/bd");

class EstudianteService {

    static async login(id, contraseña) {
        const [rows] = await bd.query(
            "SELECT * FROM estudiante WHERE id = ? AND contraseña = ?",
            [id, contraseña]
        );
        return rows;
    }

    static async verMaterias() {
        const [rows] = await bd.query(
            `SELECT materia.*, profesor.nombre AS profesor
             FROM materia
             INNER JOIN profesor ON profesor.id = materia.idProfesor`
        );
        return rows;
    }

    static async inscribir(idMateria, idEstudiante) {
        await bd.query(
            "INSERT INTO inscripcion (idMateria, idEstudiante) VALUES (?,?)",
            [idMateria, idEstudiante]
        );
        return { mensaje: "Inscripción exitosa" };
    }

    static async verInscritas(idEstudiante) {
        const [rows] = await bd.query(
            `SELECT materia.*
             FROM inscripcion
             INNER JOIN materia ON materia.id = inscripcion.idMateria
             WHERE inscripcion.idEstudiante = ?`,
            [idEstudiante]
        );
        return rows;
    }
}

module.exports = EstudianteService;
