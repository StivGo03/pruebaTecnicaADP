const express = require("express");
const router = express.Router();
const profesorControlador = require("../controllers/profesorControlador");

router.post("/login", profesorControlador.login);
router.post("/asignar-materia", profesorControlador.asignarMateria);
router.get("/estudiantes/:idProfesor", profesorControlador.verEstudiantesMateria);

module.exports = router;

