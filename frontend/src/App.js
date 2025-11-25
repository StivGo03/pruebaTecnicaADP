import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginUnificado from "./components/LoginUnificado";
import MenuEstudiante from "./components/MenuEstudiante";
import MenuProfesor from "./components/MenuProfesor";
import VerMaterias from "./components/VerMaterias";
import InscribirMateria from "./components/InscribirMateria";
import AsignarMateria from "./components/AsignarMateria";
import VerEstudiantes from "./components/VerEstudiantes";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginUnificado />} />
        <Route path="/menu-estudiante/:id" element={<MenuEstudiante />} />
        <Route path="/menu-profesor/:id" element={<MenuProfesor />} />
        <Route path="/materias" element={<VerMaterias />} />
        <Route path="/inscribir" element={<InscribirMateria />} />
        <Route path="/asignar" element={<AsignarMateria />} />
        <Route path="/estudiantes/:id" element={<VerEstudiantes />} />
        <Route path="/inscritas/:id" element={<VerMaterias />} /> {/* Puedes hacer un componente separado si quieres */}
      </Routes>
    </Router>
  );
}

export default App;
