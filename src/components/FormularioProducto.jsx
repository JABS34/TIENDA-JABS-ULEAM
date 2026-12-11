import { useState } from 'react';
import { CATEGORIAS } from '../data/categorias';
import { validarProducto } from '../utiles/validarProducto';

export default function FormularioProducto({ productoInicial, onGuardar }) {
  const [formData, setFormData] = useState(
    productoInicial || {
      nombre: '',
      precio: '',
      stock: '',
      categoria: CATEGORIAS[0],
      imagen: '',
      descripcion: ''
    }
  );

  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarProducto(formData);
    if (Object.keys(errs).length > 0) {
      setErrores(errs);
    } else {
      setErrores({});
      onGuardar({
        ...formData,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock, 10)
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulario-producto">
      <div className="campo-form">
        <label>Nombre del Producto:</label>
        <input 
          type="text" 
          name="nombre" 
          value={formData.nombre} 
          onChange={handleChange} 
        />
        {errores.nombre && <p className="error-texto">{errores.nombre}</p>}
      </div>

      <div className="campo-form">
        <label>Precio ($):</label>
        <input 
          type="number" 
          step="0.01" 
          name="precio" 
          value={formData.precio} 
          onChange={handleChange} 
        />
        {errores.precio && <p className="error-texto">{errores.precio}</p>}
      </div>

      <div className="campo-form">
        <label>Stock:</label>
        <input 
          type="number" 
          name="stock" 
          value={formData.stock} 
          onChange={handleChange} 
        />
        {errores.stock && <p className="error-texto">{errores.stock}</p>}
      </div>

      <div className="campo-form">
        <label>Categoría:</label>
        <select name="categoria" value={formData.categoria} onChange={handleChange}>
          {CATEGORIAS.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="campo-form">
        <label>URL de Imagen:</label>
        <input 
          type="text" 
          name="imagen" 
          value={formData.imagen} 
          onChange={handleChange} 
        />
        {errores.imagen && <p className="error-texto">{errores.imagen}</p>}
      </div>

      <div className="campo-form">
        <label>Descripción:</label>
        <textarea 
          name="descripcion" 
          value={formData.descripcion} 
          onChange={handleChange} 
        />
      </div>

      <button type="submit" className="boton-primario">
        Guardar Producto
      </button>
    </form>
  );
}