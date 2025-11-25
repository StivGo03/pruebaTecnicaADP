const express = require("express");
const router = express.Router();
const usuarioControlador = require("../controllers/usuarioControlador");

router.post("/crear", usuarioControlador.crear);

module.exports = router;
