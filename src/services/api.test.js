import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { obtenerLibros } from './api';

describe('obtenerLibros', () => {
  test('devuelve los libros con sus copias y prestatarios', async () => {
    const libros = await obtenerLibros();

    expect(libros).toHaveLength(32);
    expect(libros[0]).toMatchObject({
      titulo: 'Cien años de soledad',
      copiasTotales: 4,
      copiasPrestadas: 3,
      copiasDisponibles: 1,
    });
    const nombres = libros[0].prestatarios.map((p) => p.nombre);
    expect(nombres).toEqual(['Ana Rojas', 'Benjamín Soto', 'Elena Vidal']);
  });

  test('lanza un error si el servidor falla', async () => {
    server.use(http.get('/api/libros', () => new HttpResponse(null, { status: 500 })));

    await expect(obtenerLibros()).rejects.toThrow('Error 500');
  });
});
