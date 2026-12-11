import { useState, useEffect } from 'react';
import { listarProductos } from '../services/productosApi';

export default function PanelDocente() {
  const [resumen, setResumen] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const productos = await listarProductos();
        const agrupado = {};

        productos.forEach((p) => {
          const prop = p.propietario || 'Anónimo';
          if (!agrupado[prop]) {
            agrupado[prop] = { totalProductos: 0, stockTotal: 0 };
          }
          agrupado[prop].totalProductos += 1;
          agrupado[prop].stockTotal += Number(p.stock) || 0;
        });

        const lista = Object.keys(agrupado).map((prop) => ({
          propietario: prop,
          ...agrupado[prop]
        }));

        setResumen(lista);
      } catch (err) {
        console.error(err);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  if (cargando) return <p className="centrado">Cargando panel de docente...</p>;

  return (
    <div>
      <h2>Panel del Docente - Resumen por Propietario</h2>
      <table className="tabla-docente">
        <thead>
          <tr>
            <th>OID del Propietario</th>
            <th>Total de Productos Registrados</th>
            <th>Stock Acumulado</th>
          </tr>
        </thead>
        <tbody>
          {resumen.map((item) => (
            <tr key={item.propietario}>
              <td>{item.propietario}</td>
              <td>{item.totalProductos}</td>
              <td>{item.stockTotal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}