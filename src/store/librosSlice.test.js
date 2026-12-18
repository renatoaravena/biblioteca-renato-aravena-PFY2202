import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { crearStore } from './index';
import {
  buscar,
  cargarLibros,
  seleccionarGenero,
  seleccionarSituacion,
  selectCatalogo,
  selectEstado,
  selectResumen,
  selectSituaciones,
} from './librosSlice';

async function crearStoreConLibros() {
  const store = crearStore();
  await store.dispatch(cargarLibros());
  return store;
}

describe('librosSlice', () => {
  test('carga los libros y cambia el estado', async () => {
    const store = crearStore();
    expect(selectEstado(store.getState())).toBe('inicial');

    const carga = store.dispatch(cargarLibros());
    expect(selectEstado(store.getState())).toBe('cargando');

    await carga;
    expect(selectEstado(store.getState())).toBe('listo');
    expect(selectResumen(store.getState())).toEqual({
      prestadas: 17,
      atrasadas: 2,
      disponibles: 75,
      titulos: 32,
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
    const store = await crearStoreConLibros();

    await store.dispatch(cargarLibros());

    expect(peticiones).toBe(1);
  });

  test('guarda el error y permite volver a intentar', async () => {
    server.use(
      http.get('/api/libros', () => new HttpResponse(null, { status: 500 }), { once: true })
    );
    const store = await crearStoreConLibros();
    expect(selectEstado(store.getState())).toBe('error');

    await store.dispatch(cargarLibros());
    expect(selectEstado(store.getState())).toBe('listo');
  });

  test('muestra como máximo 10 libros por género', async () => {
    const store = await crearStoreConLibros();

    const catalogo = selectCatalogo(store.getState());
    const novela = catalogo.find((grupo) => grupo.genero === 'Novela');

    expect(novela.total).toBe(12);
    expect(novela.libros).toHaveLength(10);
    expect(catalogo.every((grupo) => grupo.libros.length <= 10)).toBe(true);
  });

  test('filtra por género', async () => {
    const store = await crearStoreConLibros();
    expect(selectCatalogo(store.getState())).toHaveLength(5);

    store.dispatch(seleccionarGenero('Poesía'));

    const catalogo = selectCatalogo(store.getState());
    expect(catalogo.map((grupo) => grupo.genero)).toEqual(['Poesía']);
  });

  test('separa los libros prestados de los no prestados', async () => {
    const store = await crearStoreConLibros();
    const librosVisibles = () => selectCatalogo(store.getState()).flatMap((grupo) => grupo.libros);

    store.dispatch(seleccionarSituacion('Prestados'));
    expect(librosVisibles().every((libro) => libro.copiasPrestadas > 0)).toBe(true);

    store.dispatch(seleccionarSituacion('No prestados'));
    expect(librosVisibles().every((libro) => libro.copiasPrestadas === 0)).toBe(true);
  });

  test.each([
    ['título sin tildes', 'cien anos', 'Cien años de soledad'],
    ['autor', 'ORWELL', '1984'],
    ['ISBN con guiones', '978-956-7000-17-3', 'Neuromante'],
    ['ISBN sin guiones', '9789567000173', 'Neuromante'],
  ])('busca por %s', async (_, texto, titulo) => {
    const store = await crearStoreConLibros();

    store.dispatch(buscar(texto));

    const libros = selectCatalogo(store.getState()).flatMap((grupo) => grupo.libros);
    expect(libros.map((libro) => libro.titulo)).toEqual([titulo]);
  });

  test('cuenta los libros de cada situación según el género elegido', async () => {
    const store = await crearStoreConLibros();
    store.dispatch(seleccionarGenero('Ciencia ficción'));

    expect(selectSituaciones(store.getState())).toEqual([
      { nombre: 'Todos', cantidad: 6 },
      { nombre: 'Prestados', cantidad: 3 },
      { nombre: 'No prestados', cantidad: 3 },
    ]);
  });
});
