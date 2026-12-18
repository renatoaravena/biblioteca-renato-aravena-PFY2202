import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import Inicio from './Inicio';

describe('Página Inicio', () => {
  test('muestra el resumen y los géneros', async () => {
    renderizar(<Inicio />);

    expect(screen.getByRole('heading', { name: 'Lecturas para Todos' })).toBeInTheDocument();
    expect((await screen.findByText('Títulos en catálogo')).nextSibling).toHaveTextContent('32');
    expect(screen.getByText('Copias disponibles').nextSibling).toHaveTextContent('75');
    expect(screen.getByText('Copias prestadas').nextSibling).toHaveTextContent('17');
    expect(screen.getByRole('link', { name: 'Novela 12 títulos' })).toBeInTheDocument();
  });

  test('muestra un error si la API falla', async () => {
    server.use(http.get('/api/libros', () => new HttpResponse(null, { status: 500 })));
    renderizar(<Inicio />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los libros.');
  });
});
