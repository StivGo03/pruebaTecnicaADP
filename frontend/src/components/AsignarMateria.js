import React, { useState } from "react";
import { asignarMateria } from "../api";

function AsignarMateria() {
  const [nombre, setNombre] = useState("");
  const [idProfesor, setIdProfesor] = useState("");
  const [creditos, setCreditos] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleAsignar = async () => {
    try {
      const res = await asignarMateria(nombre, idProfesor, creditos);
      setMensaje(res.data.mensaje);
    } catch {
      setMensaje("Error al asignar materia");
    }
  };

  return (
    <div>
      <h2>Asignar Materia</h2>
      <input placeholder="Nombre Materia" value={nombre} onChange={e => setNombre(e.target.value)} />
      <input placeholder="ID Profesor" value={idProfesor} onChange={e => setIdProfesor(e.target.value)} />
      <input placeholder="Créditos" value={creditos} onChange={e => setCreditos(e.target.value)} />
      <button onClick={handleAsignar}>Asignar</button>
      <p>{mensaje}</p>
    </div>
  );
}

export default AsignarMateria;
