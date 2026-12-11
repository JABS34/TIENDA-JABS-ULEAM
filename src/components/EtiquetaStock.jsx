export default function EtiquetaStock({ stock }) {
  const esDisponible = stock > 0;
  return (
    <span className={`etiqueta-stock ${esDisponible ? 'disponible' : 'agotado'}`}>
      {esDisponible ? `En Stock (${stock})` : 'Agotado'}
    </span>
  );
}