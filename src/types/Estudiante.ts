export interface Direccion {
  calle: string;
  colonia: string;
  ciudad: string;
}

export interface Estudiante {
  numeroControl: number;
  nombre: string;
  email: string;
  direccion: Direccion;
  telefono: string;
}

export interface RespuestaEstudiantes {
  codigoEstatus: number;
  mensaje: string;
  estudiantes: Estudiante[];
}
