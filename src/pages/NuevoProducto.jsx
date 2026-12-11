import { useNavigate } from 'react-router-dom';
import FormularioProducto from '../components/FormularioProducto';
import { crearProducto } from '../services/productosApi';

export default function NuevoProducto() {
  const navigate = useNavigate();

  const handleGuardar = async (nuevoProd) => {
    try {
      await crearProducto(nuevoProd);
      navigate('/');
    } catch (err) {
      alert('Error al guardar el producto en Azure.');
    }
  };

  return (
    <div>
      <h2>Agregar Nuevo Producto</h2>
      <FormularioProducto onGuardar={handleGuardar} />
    </div>
  );
}