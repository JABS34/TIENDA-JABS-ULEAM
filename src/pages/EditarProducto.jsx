import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import FormularioProducto from '../components/FormularioProducto';
import { obtenerProducto, actualizarProducto } from '../services/productosApi';

export default function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await obtenerProducto(id);
        setProducto(data);
      } catch (err) {
        alert('No se pudo obtener el producto.');
        navigate('/');
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [id, navigate]);

  const handleGuardar = async (prodEditado) => {
    try {
      await actualizarProducto(id, prodEditado);
      navigate('/');
    } catch (err) {
      alert('Error al actualizar el producto en Azure.');
    }
  };

  if (cargando) return <p className="centrado">Cargando producto...</p>;

  return (
    <div>
      <h2>Editar Producto</h2>
      {producto && <FormularioProducto productoInicial={producto} onGuardar={handleGuardar} />}
    </div>
  );
}