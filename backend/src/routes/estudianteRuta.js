const express = require("express");
const router = express.Router();
const estudianteControlador = require("../controllers/estudianteControlador");

router.post("/login", estudianteControlador.login);
router.get("/materias", estudianteControlador.verMaterias);
router.post("/inscribir", estudianteControlador.inscribir);
router.get("/inscritas/:idEstudiante", estudianteControlador.verInscritas);

module.exports = router;
