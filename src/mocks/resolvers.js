import { buildSchema } from 'graphql';
import { libros, prestamos, usuarios } from './data';

export const schema = buildSchema(`
  type Query {
    usuarios: [Usuario!]!
    libro(id: ID!): Libro
  }

  type Usuario {
    id: ID!
    nombre: String!
    correo: String!
    prestamos: [Prestamo!]!
  }

  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    anio: Int!
    copiasTotales: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    prestamosActivos: [Prestamo!]!
  }

  type Prestamo {
    id: ID!
    fechaPrestamo: String!
    fechaDevolucion: String!
    estado: String!
    usuario: Usuario!
    libro: Libro!
  }
`);

// Fecha AAAA-MM-DD a cierta cantidad de días de hoy
function fechaRelativa(dias) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

function calcularEstado({ devuelto, termino }) {
  if (devuelto) return 'Devuelto';
  return termino < 0 ? 'Atrasado' : 'Vigente';
}

const prestamosActivosDe = (libroId) =>
  prestamos.filter((p) => p.libroId === libroId && !p.devuelto);

// GraphQL ejecuta las funciones solo si la consulta pide ese campo
function armarPrestamo(prestamo) {
  return {
    id: prestamo.id,
    fechaPrestamo: fechaRelativa(prestamo.inicio),
    fechaDevolucion: fechaRelativa(prestamo.termino),
    estado: calcularEstado(prestamo),
    usuario: () => armarUsuario(usuarios.find((u) => u.id === prestamo.usuarioId)),
    libro: () => armarLibro(libros.find((l) => l.id === prestamo.libroId)),
  };
}

function armarUsuario(usuario) {
  return {
    ...usuario,
    prestamos: () => prestamos.filter((p) => p.usuarioId === usuario.id).map(armarPrestamo),
  };
}

function armarLibro({ copias, ...libro }) {
  const copiasPrestadas = prestamosActivosDe(libro.id).length;
  return {
    ...libro,
    copiasTotales: copias,
    copiasPrestadas,
    copiasDisponibles: copias - copiasPrestadas,
    prestamosActivos: () => prestamosActivosDe(libro.id).map(armarPrestamo),
  };
}

export const resolvers = {
  usuarios: () => usuarios.map(armarUsuario),
  libro: ({ id }) => {
    const libro = libros.find((l) => l.id === id);
    if (!libro) throw new Error('El libro no existe.');
    return armarLibro(libro);
  },
};

// Respuesta REST: cada libro incluye a quienes tienen una copia prestada
export function listarLibros() {
  return libros.map((l) => {
    const { prestamosActivos, ...libro } = armarLibro(l);
    return {
      ...libro,
      prestatarios: prestamosActivos().map((p) => ({
        id: p.id,
        nombre: p.usuario().nombre,
        fechaDevolucion: p.fechaDevolucion,
        estado: p.estado,
      })),
    };
  });
}
