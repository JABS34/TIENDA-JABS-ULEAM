import { Link } from 'react-router-dom';
import { useSesion } from '../context/SesionContext';

export default function Menu({ enCarrito }) {
  const { usuario, cerrarSesion } = useSesion();

  return (
    <nav>
      <div>
        <Link to="/">Catálogo</Link>
        <Link to="/nuevo">Nuevo Producto</Link>
        {usuario?.roles?.includes('docente') && (
          <Link to="/docente">Panel Docente</Link>
        )}
      </div>
      <div className="usuario-info">
        <span>🛒 Carrito: {enCarrito}</span>
        {usuario ? (
          <>
            <span>👤 {usuario.nombre}</span>
            <button onClick={cerrarSesion} className="btn-cerrar">Cerrar Sesión</button>
          </>
        ) : (
          <Link to="/login">Iniciar Sesión</Link>
        )}
      </div>
    </nav>
  );
}