import { Navigate } from 'react-router-dom';
import { useSesion } from '../context/SesionContext';

export default function Login() {
  const { usuario, iniciarSesion } = useSesion();

  if (usuario) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="contenedor-pagina centrado">
      <h2>Iniciar Sesión</h2>
      <p>Por favor, inicia sesión con tu cuenta institucional de la ULEAM para acceder a la tienda.</p>
      <button onClick={iniciarSesion} className="boton-primario">
        Iniciar sesión con Microsoft
      </button>
    </div>
  );
}