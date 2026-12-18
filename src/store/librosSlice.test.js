import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { crearStore } from './index';
import {
  cargarLibros,
  seleccionarGenero,
  selectCatalogo,
  selectCatalogoVisible,
  selectEstado,
  selectResumen,
} from './librosSlice';

describe('librosSlice', () => {
  test('carga los libros y cambia el estado', async () => {
    const store = crearStore();
    expect(selectEstado(store.getState())).toBe('inicial');

    const carga = store.dispatch(cargarLibros());
    expect(selectEstado(store.getState())).toBe('cargando');

    await carga;
    expect(selectEstado(store.getState())).toBe('listo');
    expect(selectResumen(store.getState())).toEqual({
      titulos: 32,
      disponibles: 75,
      prestadas: 17,
    });
  });

  test('no repite la petición si los libros ya están cargados', async () => {
    let peticiones = 0;
    server.use(
      http.get('/api/libros', () => {
        peticiones += 1;
        return HttpResponse.json([]);
      })
    );
    const store = crearStore();

    await store.dispatch(cargarLibros());
    await store.dispatch(cargarLibros());

    expect(peticiones).toBe(1);
  });

  test('guarda el error y permite volver a intentar', async () => {
    server.use(
      http.get('/api/libros', () => new HttpResponse(null, { status: 500 }), { once: true })
    );
    const store = crearStore();

    await store.dispatch(cargarLibros());
    expect(selectEstado(store.getState())).toBe('error');

    await store.dispatch(cargarLibros());
    expect(selectEstado(store.getState())).toBe('listo');
  });

  test('muestra como máximo 10 libros por género', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros());

    const catalogo = selectCatalogo(store.getState());
    const novela = catalogo.find((grupo) => grupo.genero === 'Novela');

    expect(novela.total).toBe(12);
    expect(novela.libros).toHaveLength(10);
    expect(catalogo.every((grupo) => grupo.libros.length <= 10)).toBe(true);
  });

  test('filtra el catálogo por el género elegido', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros());
    expect(selectCatalogoVisible(store.getState())).toHaveLength(5);

    store.dispatch(seleccionarGenero('Poesía'));

    const visible = selectCatalogoVisible(store.getState());
    expect(visible.map((grupo) => grupo.genero)).toEqual(['Poesía']);
  });
});
