import { useEffect, useState } from "react";
import type { RespuestaEstudiantes } from "./types/Estudiante";
import { obtenerEstudiantes } from "./services/estudianteService";
import "./App.css";

function App() {
  const [respuesta, setRespuesta] = useState<RespuestaEstudiantes | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerEstudiantes()
      .then((data) => setRespuesta(data))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <p className="mensaje">Cargando...</p>;

  return (
    <div className="contenedor">
      <h1>Lista Estudiantes</h1>

      <div className="info-respuesta">
        <p><strong>Codigo de estatus:</strong> {respuesta.codigoEstatus}</p>
        <p><strong>Mensaje:</strong> {respuesta.mensaje}</p>
        <p><strong>Total de estudiantes:</strong> {respuesta.estudiantes.length}</p>
      </div>

      <table>
        <thead>
          <tr>
            <th>Numero de Control</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Calle</th>
            <th>Colonia</th>
            <th>Ciudad</th>
            <th>Telefono</th>
          </tr>
        </thead>
        <tbody>
          {respuesta.estudiantes.map((est) => (
            <tr key={est.numeroControl}>
              <td>{est.numeroControl}</td>
              <td>{est.nombre}</td>
              <td>{est.email}</td>
              <td>{est.direccion.calle}</td>
              <td>{est.direccion.colonia}</td>
              <td>{est.direccion.ciudad}</td>
              <td>{est.telefono}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
