import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <div className="contenedor-pagina centrado">
      <h2>404 - Página No Encontrada</h2>
      <p>La ruta a la que intentas acceder no existe.</p>
      <Link to="/" className="boton-primario">Volver al Catálogo</Link>
    </div>
  );
}