import { useState, useEffect } from 'react';
import { listarProductos, eliminarProducto, actualizarProducto } from '../services/productosApi';
import TarjetaProducto from '../components/TarjetaProducto';
import { CATEGORIAS } from '../data/categorias';

export default function Catalogo({ onAgregarAlCarrito }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const cargarDatos = async () => {
    try {
      setCargando(true);
      const datos = await listarProductos();
      setProductos(datos);
    } catch (err) {
      setError('No se pudieron cargar los productos desde Azure.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleEliminar = async (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este producto?')) {
      try {
        await eliminarProducto(id);
        setProductos((prev) => prev.filter((p) => p.id !== id));
      } catch (err) {
        alert('Error al eliminar el producto.');
      }
    }
  };

  const handleComprar = async (producto) => {
    if (producto.stock > 0) {
      const productoActualizado = { ...producto, stock: producto.stock - 1 };
      try {
        await actualizarProducto(producto.id, productoActualizado);
        setProductos((prev) => prev.map((p) => p.id === producto.id ? productoActualizado : p));
        onAgregarAlCarrito();
      } catch (err) {
        alert('Error al actualizar el stock.');
      }
    }
  };

  const productosFiltrados = productos.filter((p) => {
    const coincideCategoria = filtroCategoria === '' || p.categoria === filtroCategoria;
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  if (cargando) return <p className="centrado">Cargando catálogo desde Azure...</p>;
  if (error) return <p className="error-texto centrado">{error}</p>;

  return (
    <div>
      <h2>Catálogo de Productos</h2>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input 
          type="text" 
          placeholder="Buscar producto..." 
          value={busqueda} 
          onChange={(e) => setBusqueda(e.target.value)} 
          style={{ padding: '0.5rem', width: '300px' }}
        />
        <select 
          value={filtroCategoria} 
          onChange={(e) => setFiltroCategoria(e.target.value)}
          style={{ padding: '0.5rem' }}
        >
          <option value="">Todas las categorías</option>
          {CATEGORIAS.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {productosFiltrados.length === 0 ? (
        <p>No hay productos disponibles.</p>
      ) : (
        <div className="grid-productos">
          {productosFiltrados.map((prod) => (
            <TarjetaProducto 
              key={prod.id} 
              producto={prod} 
              onEliminar={handleEliminar} 
              onAgregarAlCarrito={handleComprar}
            />
          ))}
        </div>
      )}
    </div>
  );
}