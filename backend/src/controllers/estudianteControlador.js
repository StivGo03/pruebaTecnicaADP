const bd = require("../config/bd");

module.exports = {

    async login(req, res) {
        const { id, contraseña } = req.body;

        const [rows] = await bd.query(
            "SELECT * FROM estudiante WHERE id = ? AND contraseña = ?",
            [id, contraseña]
        );

        if (rows.length === 0) {
            return res.status(401).json({ mensaje: "Credenciales incorrectas" });
        }

        res.json({ mensaje: "Login exitoso", estudiante: rows[0] });
    },

    async verMaterias(req, res) {
        const [rows] = await bd.query(
            `SELECT materia.*, profesor.nombre AS profesor
             FROM materia
             INNER JOIN profesor ON profesor.id = materia.idProfesor`
        );

        res.json(rows);
    },

    async inscribir(req, res) {
        const { idMateria, idEstudiante } = req.body;

        await bd.query(
            "INSERT INTO inscripcion (idMateria, idEstudiante) VALUES (?,?)",
            [idMateria, idEstudiante]
        );

        res.json({ mensaje: "Inscripción realizada" });
    },

    async verInscritas(req, res) {
        const { idEstudiante } = req.params;

        const [rows] = await bd.query(
            `SELECT materia.*
             FROM inscripcion
             INNER JOIN materia ON inscripcion.idMateria = materia.id
             WHERE inscripcion.idEstudiante = ?`,
            [idEstudiante]
        );

        res.json(rows);
    }
};
