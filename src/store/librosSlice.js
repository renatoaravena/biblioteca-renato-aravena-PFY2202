import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { obtenerLibros } from '../services/api';

export const TODOS = 'Todos';
export const MAXIMO_POR_GENERO = 10;

export const cargarLibros = createAsyncThunk('libros/cargar', () => obtenerLibros(), {
  // Evita repetir la petición si los libros ya están en el store
  condition: (_, { getState }) => !['cargando', 'listo'].includes(getState().libros.estado),
});

const librosSlice = createSlice({
  name: 'libros',
  initialState: { lista: [], estado: 'inicial', genero: TODOS },
  reducers: {
    seleccionarGenero(state, action) {
      state.genero = action.payload;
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

export const { seleccionarGenero } = librosSlice.actions;

export const selectLibros = (state) => state.libros.lista;
export const selectEstado = (state) => state.libros.estado;
export const selectGenero = (state) => state.libros.genero;

// Libros agrupados por género: [{ genero, total, libros }], con un máximo de 10 cada uno
export const selectCatalogo = createSelector([selectLibros], (lista) =>
  [...new Set(lista.map((libro) => libro.genero))].map((genero) => {
    const libros = lista.filter((libro) => libro.genero === genero);
    return { genero, total: libros.length, libros: libros.slice(0, MAXIMO_POR_GENERO) };
  })
);

export const selectCatalogoVisible = createSelector(
  [selectCatalogo, selectGenero],
  (catalogo, genero) =>
    genero === TODOS ? catalogo : catalogo.filter((grupo) => grupo.genero === genero)
);

export const selectResumen = createSelector([selectLibros], (lista) => ({
  titulos: lista.length,
  disponibles: lista.reduce((suma, libro) => suma + libro.copiasDisponibles, 0),
  prestadas: lista.reduce((suma, libro) => suma + libro.copiasPrestadas, 0),
}));

export default librosSlice.reducer;
