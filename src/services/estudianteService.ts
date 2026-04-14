import type { RespuestaEstudiantes } from "../types/Estudiante";

const API_URL = "http://localhost:8080/api/v1/alumnos";

export const obtenerEstudiantes = async (): Promise<RespuestaEstudiantes> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  return await response.json();
};
