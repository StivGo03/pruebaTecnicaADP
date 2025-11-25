const bd = require("../config/bd");

module.exports = {

    async login(req, res) {
        const { id, contraseña } = req.body;

        const [rows] = await bd.query(
            "SELECT * FROM profesor WHERE id = ? AND contraseña = ?",
            [id, contraseña]
        );

        if (rows.length === 0) {
            return res.status(401).json({ mensaje: "Credenciales inválidas" });
        }

        res.json({ mensaje: "Login exitoso", profesor: rows[0] });
    },

    async asignarMateria(req, res) {
        const { nombre, idProfesor, creditos } = req.body;

        await bd.query(
            "INSERT INTO materia (nombre, idProfesor, creditos) VALUES (?,?,?)",
            [nombre, idProfesor, creditos]
        );

        res.json({ mensaje: "Materia asignada correctamente" });
    },

    async verEstudiantesMateria(req, res) {
        const { idProfesor } = req.params;

        const [rows] = await bd.query(
            `SELECT estudiante.* , materia.nombre AS materia
             FROM inscripcion
             INNER JOIN estudiante ON inscripcion.idEstudiante = estudiante.id
             INNER JOIN materia ON inscripcion.idMateria = materia.id
             WHERE materia.idProfesor = ?`,
            [idProfesor]
        );

        res.json(rows);
    }
};
