const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const usuarioRuta = require("./src/routes/usuarioRuta");
const profesorRuta = require("./src/routes/profesorRuta");
const estudianteRuta = require("./src/routes/estudianteRuta");

app.use("/usuario", usuarioRuta);
app.use("/profesor", profesorRuta);
app.use("/estudiante", estudianteRuta);

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});
