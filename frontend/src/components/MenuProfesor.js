import React from "react";
import { Link, useParams } from "react-router-dom";

function MenuProfesor() {
  const { id } = useParams();

  return (
    <div>
      <h2>Bienvenido Profesor: {id}</h2>
      <ul>
        <li><Link to="/materias">Ver Materias</Link></li>
        <li><Link to="/asignar">Asignar Materia</Link></li>
        <li><Link to={`/estudiantes/${id}`}>Ver Estudiantes</Link></li>
      </ul>
    </div>
  );
}

export default MenuProfesor;
