const UsuarioService = require("../services/usuarioServicio");

module.exports = {

    async crear(req, res) {
        const { nombre, tipo, contraseña, id } = req.body;

        const resultado = await UsuarioService.crearUsuario(
            nombre,
            tipo,
            contraseña,
            id
        );

        res.json(resultado);
    }
};
