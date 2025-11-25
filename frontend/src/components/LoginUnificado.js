import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginEstudiante, loginProfesor } from "../api";

function LoginUnificado() {
  const [id, setId] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const resEstudiante = await loginEstudiante(id, contraseña);
      if (resEstudiante.data && resEstudiante.data.estudiante) {
        navigate(`/menu-estudiante/${id}`);
        return;
      }
    } catch {}

    try {
      const resProfesor = await loginProfesor(id, contraseña);
      if (resProfesor.data && resProfesor.data.profesor) {
        navigate(`/menu-profesor/${id}`);
        return;
      }
    } catch {
      setMensaje("Credenciales incorrectas");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="ID" value={id} onChange={e => setId(e.target.value)} />
      <input placeholder="Contraseña" type="password" value={contraseña} onChange={e => setContraseña(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <p>{mensaje}</p>
    </div>
  );
}

export default LoginUnificado;
