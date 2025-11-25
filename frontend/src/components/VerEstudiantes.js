import React, { useEffect, useState } from "react";
import { verEstudiantesMateria } from "../api";
import { useParams } from "react-router-dom";

function VerEstudiantes() {
  const { id } = useParams();
  const [estudiantes, setEstudiantes] = useState([]);

  useEffect(() => {
    const fetchEstudiantes = async () => {
      const res = await verEstudiantesMateria(id);
      setEstudiantes(res.data);
    };
    fetchEstudiantes();
  }, [id]);

  return (
    <div>
      <h2>Estudiantes inscritos en tus materias</h2>
      <ul>
        {estudiantes.map(e => (
          <li key={e.id}>{e.nombre} - Materia: {e.materia}</li>
        ))}
      </ul>
    </div>
  );
}

export default VerEstudiantes;
