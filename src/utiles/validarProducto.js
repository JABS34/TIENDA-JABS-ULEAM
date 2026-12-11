export function validarProducto(producto) {
  const errores = {};

  if (!producto.nombre || producto.nombre.trim() === '') {
    errores.nombre = 'El nombre es obligatorio.';
  }

  if (producto.precio === '' || isNaN(producto.precio) || Number(producto.precio) <= 0) {
    errores.precio = 'El precio debe ser un número mayor a 0.';
  }

  if (producto.stock === '' || isNaN(producto.stock) || Number(producto.stock) < 0) {
    errores.stock = 'El stock debe ser un número mayor o igual a 0.';
  }

  if (!producto.imagen || producto.imagen.trim() === '') {
    errores.imagen = 'La URL de la imagen es obligatoria.';
  }

  return errores;
}