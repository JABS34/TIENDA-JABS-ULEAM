import { Link } from 'react-router-dom';
import EtiquetaStock from './EtiquetaStock';

export default function TarjetaProducto({ producto, onEliminar, onAgregarAlCarrito }) {
  const { id, nombre, precio, stock, imagen, categoria } = producto;

  return (
    <div className="tarjeta-producto">
      <img src={imagen || 'https://via.placeholder.com/200'} alt={nombre} className="tarjeta-imagen" />
      <h3>{nombre}</h3>
      <p><strong>Categoría:</strong> {categoria}</p>
      <p><strong>Precio:</strong> ${Number(precio).toFixed(2)}</p>
      <EtiquetaStock stock={stock} />
      <div className="tarjeta-acciones">
        {stock > 0 && (
          <button onClick={() => onAgregarAlCarrito(producto)} className="btn-carrito">
            🛒 Comprar
          </button>
        )}
        <Link to={`/editar/${id}`} className="btn-editar">✏️ Editar</Link>
        <button onClick={() => onEliminar(id)} className="btn-eliminar">🗑️ Eliminar</button>
      </div>
    </div>
  );
}