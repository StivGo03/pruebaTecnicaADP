import React, { useState } from "react";
import { loginEstudiante } from "../api";

function LoginEstudiante() {
  const [id, setId] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleLogin = async () => {
    try {
      const res = await loginEstudiante(id, contraseña);
      setMensaje(res.data.mensaje);
    } catch (err) {
      setMensaje("Error: Credenciales incorrectas");
    }
  };

  return (
    <div>
      <h2>Login Estudiante</h2>
      <input placeholder="ID" value={id} onChange={e => setId(e.target.value)} />
      <input placeholder="Contraseña" type="password" value={contraseña} onChange={e => setContraseña(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <p>{mensaje}</p>
    </div>
  );
}

export default LoginEstudiante;
