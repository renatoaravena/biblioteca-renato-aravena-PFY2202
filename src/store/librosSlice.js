import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { obtenerLibros } from '../services/api';
import { normalizar } from '../utils/formato';

export const TODOS = 'Todos';
export const MAXIMO_POR_GENERO = 10;

const situaciones = {
  [TODOS]: () => true,
  Prestados: (libro) => libro.copiasPrestadas > 0,
  'No prestados': (libro) => libro.copiasPrestadas === 0,
};

export const cargarLibros = createAsyncThunk('libros/cargar', () => obtenerLibros(), {
  // Evita repetir la petición si los libros ya están en el store
  condition: (_, { getState }) => !['cargando', 'listo'].includes(getState().libros.estado),
});

const librosSlice = createSlice({
  name: 'libros',
  initialState: { lista: [], estado: 'inicial', genero: TODOS, situacion: TODOS, busqueda: '' },
  reducers: {
    seleccionarGenero(state, action) {
      state.genero = action.payload;
    },
    seleccionarSituacion(state, action) {
      state.situacion = action.payload;
    },
    buscar(state, action) {
      state.busqueda = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarLibros.pending, (state) => {
        state.estado = 'cargando';
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        state.estado = 'listo';
        state.lista = action.payload;
      })
      .addCase(cargarLibros.rejected, (state) => {
        state.estado = 'error';
      });
  },
});

export const { seleccionarGenero, seleccionarSituacion, buscar } = librosSlice.actions;

export const selectLibros = (state) => state.libros.lista;
export const selectEstado = (state) => state.libros.estado;
export const selectGenero = (state) => state.libros.genero;
export const selectSituacion = (state) => state.libros.situacion;
export const selectBusqueda = (state) => state.libros.busqueda;

const generosDe = (libros) => [...new Set(libros.map((libro) => libro.genero))];

export const selectGeneros = createSelector([selectLibros], generosDe);

// El ISBN se puede buscar con o sin guiones
const coincide = ({ titulo, autor, isbn }, texto) =>
  [titulo, autor, isbn, isbn.replaceAll('-', '')].some((dato) => normalizar(dato).includes(texto));

const selectLibrosBuscados = createSelector(
  [selectLibros, selectGenero, selectBusqueda],
  (lista, genero, busqueda) => {
    const texto = normalizar(busqueda);
    return lista.filter(
      (libro) => (genero === TODOS || libro.genero === genero) && coincide(libro, texto)
    );
  }
);

// Cantidad de libros en cada situación: [{ nombre, cantidad }]
export const selectSituaciones = createSelector([selectLibrosBuscados], (libros) =>
  Object.entries(situaciones).map(([nombre, cumple]) => ({
    nombre,
    cantidad: libros.filter(cumple).length,
  }))
);

// Libros filtrados y agrupados: [{ genero, total, libros }], con un máximo de 10 por género
export const selectCatalogo = createSelector(
  [selectLibrosBuscados, selectSituacion],
  (librosBuscados, situacion) => {
    const filtrados = librosBuscados.filter(situaciones[situacion]);
    return generosDe(filtrados).map((genero) => {
      const libros = filtrados.filter((libro) => libro.genero === genero);
      return { genero, total: libros.length, libros: libros.slice(0, MAXIMO_POR_GENERO) };
    });
  }
);

export const selectResumen = createSelector([selectLibros], (lista) => {
  const prestatarios = lista.flatMap((libro) => libro.prestatarios);
  return {
    prestadas: prestatarios.length,
    atrasadas: prestatarios.filter((p) => p.estado === 'Atrasado').length,
    disponibles: lista.reduce((suma, libro) => suma + libro.copiasDisponibles, 0),
    titulos: lista.length,
  };
});

export default librosSlice.reducer;
