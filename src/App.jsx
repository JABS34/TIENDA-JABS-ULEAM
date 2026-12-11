import { Routes, Route } from 'react-router-dom';
import Encabezado from './components/Encabezado';
import Menu from './components/Menu';
import Login from './pages/Login';
import Catalogo from './pages/Catalogo';
import NuevoProducto from './pages/NuevoProducto';
import EditarProducto from './pages/EditarProducto';
import PanelDocente from './pages/PanelDocente';
import NoEncontrada from './pages/NoEncontrada';
import RutaProtegida from './components/RutaProtegida';
import { useState } from 'react';

export default function App() {
  const [enCarrito, setEnCarrito] = useState(0);

  const handleAgregarAlCarrito = () => {
    setEnCarrito((prev) => prev + 1);
  };

  return (
    <div className="app">
      <Encabezado />
      <Menu enCarrito={enCarrito} />
      <main>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/" 
            element={<RutaProtegida><Catalogo onAgregarAlCarrito={handleAgregarAlCarrito} /></RutaProtegida>} 
          />
          <Route 
            path="/nuevo" 
            element={<RutaProtegida><NuevoProducto /></RutaProtegida>} 
          />
          <Route 
            path="/editar/:id" 
            element={<RutaProtegida><EditarProducto /></RutaProtegida>} 
          />
          <Route 
            path="/docente" 
            element={<RutaProtegida rol="docente"><PanelDocente /></RutaProtegida>} 
          />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <footer>
        <p>BERMELLO SANCHEZ JONTHAN ALEXANDER - Aplicaciones Web II</p>
      </footer>
    </div>
  );
}