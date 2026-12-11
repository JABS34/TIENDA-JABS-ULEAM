import { obtenerToken } from '../auth/msal';

const URL_API = import.meta.env.VITE_API_URL;
const COLECCION = 'productos';

async function realizarPeticion(endpoint = '', opciones = {}) {
  const token = await obtenerToken();
  const headers = {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + token,
    ...(opciones.headers || {})
  };

  const respuesta = await fetch(URL_API + endpoint, {
    ...opciones,
    headers
  });

  if (!respuesta.ok) {
    throw new Error('Error HTTP: ' + respuesta.status);
  }

  if (respuesta.status === 204) {
    return null;
  }

  return await respuesta.json();
}

function aProducto(registro) {
  const datosParsed = typeof registro.datos === 'string' ? JSON.parse(registro.datos) : registro.datos;
  return {
    id: registro.id,
    propietario: registro.propietario,
    ...datosParsed
  };
}

function aDatos(producto) {
  const { id, propietario, ...resto } = producto;
  return JSON.stringify(resto);
}

export async function listarProductos() {
  const filtro = encodeURIComponent("coleccion eq '" + COLECCION + "'");
  const data = await realizarPeticion("?filter=" + filtro);
  const registros = data.value || [];
  return registros.map(aProducto);
}

export async function obtenerProducto(id) {
  const data = await realizarPeticion("/" + id);
  if (!data.value || data.value.length === 0) {
    throw new Error('No se encontró el producto');
  }
  return aProducto(data.value[0]);
}

export async function crearProducto(producto) {
  const body = {
    coleccion: COLECCION,
    datos: aDatos(producto)
  };
  const data = await realizarPeticion('', {
    method: 'POST',
    body: JSON.stringify(body)
  });
  return aProducto(data.value[0] || data);
}

export async function actualizarProducto(id, producto) {
  const body = {
    datos: aDatos(producto)
  };
  const data = await realizarPeticion("/" + id, {
    method: 'PATCH',
    body: JSON.stringify(body)
  });
  return data ? aProducto(data) : producto;
}

export async function eliminarProducto(id) {
  await realizarPeticion("/" + id, {
    method: 'DELETE'
  });
}