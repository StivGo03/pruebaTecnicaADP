import React, { useState } from "react";
import { inscribirMateria } from "../api";

function InscribirMateria() {
  const [idMateria, setIdMateria] = useState("");
  const [idEstudiante, setIdEstudiante] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleInscribir = async () => {
    try {
      const res = await inscribirMateria(idMateria, idEstudiante);
      setMensaje(res.data.mensaje);
    } catch {
      setMensaje("Error al inscribir");
    }
  };

  return (
    <div>
      <h2>Inscribir Materia</h2>
      <input placeholder="ID Materia" value={idMateria} onChange={e => setIdMateria(e.target.value)} />
      <input placeholder="ID Estudiante" value={idEstudiante} onChange={e => setIdEstudiante(e.target.value)} />
      <button onClick={handleInscribir}>Inscribir</button>
      <p>{mensaje}</p>
    </div>
  );
}

export default InscribirMateria;
