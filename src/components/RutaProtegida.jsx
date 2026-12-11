import { Navigate } from 'react-router-dom';
import { useSesion } from '../context/SesionContext';

export default function RutaProtegida({ children, rol }) {
  const { usuario } = useSesion();

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (rol && !usuario.roles?.includes(rol)) {
    return (
      <div className="contenedor-pagina centrado">
        <h2>No Autorizado</h2>
        <p>Su cuenta no tiene el rol requerido ({rol}) para acceder a esta página.</p>
      </div>
    );
  }

  return children;
}