import { gql } from '@apollo/client';

export const OBTENER_USUARIOS = gql`
  query ObtenerUsuarios {
    usuarios {
      id
      nombre
      correo
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`;

export const OBTENER_LIBRO = gql`
  query ObtenerLibro($id: ID!) {
    libro(id: $id) {
      id
      titulo
      autor
      isbn
      genero
      anio
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestamosActivos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        usuario {
          id
          nombre
          correo
        }
      }
    }
  }
`;
