import React, { useEffect, useState } from "react";
import { verMaterias } from "../api";

function VerMaterias() {
  const [materias, setMaterias] = useState([]);

  useEffect(() => {
    const fetchMaterias = async () => {
      const res = await verMaterias();
      setMaterias(res.data);
    };
    fetchMaterias();
  }, []);

  return (
    <div>
      <h2>Materias Disponibles</h2>
      <ul>
        {materias.map(m => (
          <li key={m.id}>{m.nombre} - Profesor: {m.profesor}</li>
        ))}
      </ul>
    </div>
  );
}

export default VerMaterias;
