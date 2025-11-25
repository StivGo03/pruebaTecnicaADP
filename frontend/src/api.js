import axios from "axios";

const API_URL = "http://localhost:3000";

// Estudiante
export const loginEstudiante = (id, contraseña) =>
  axios.post(`${API_URL}/estudiante/login`, { id, contraseña });

export const verMaterias = () =>
  axios.get(`${API_URL}/estudiante/materias`);

export const inscribirMateria = (idMateria, idEstudiante) =>
  axios.post(`${API_URL}/estudiante/inscribir`, { idMateria, idEstudiante });

export const verMateriasInscritas = (idEstudiante) =>
  axios.get(`${API_URL}/estudiante/inscritas/${idEstudiante}`);

// Profesor
export const loginProfesor = (id, contraseña) =>
  axios.post(`${API_URL}/profesor/login`, { id, contraseña });

export const asignarMateria = (nombre, idProfesor, creditos) =>
  axios.post(`${API_URL}/profesor/asignar-materia`, { nombre, idProfesor, creditos });

export const verEstudiantesMateria = (idProfesor) =>
  axios.get(`${API_URL}/profesor/estudiantes/${idProfesor}`);
