import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import Libros from './Libros';

describe('Página Libros', () => {
  test('muestra un mensaje mientras carga', () => {
    renderizar(<Libros />);
    expect(screen.getByText('Cargando libros...')).toBeInTheDocument();
  });

  test('agrupa los libros por género con un máximo de 10', async () => {
    renderizar(<Libros />);

    const novela = await screen.findByRole('region', { name: 'Novela' });
    expect(screen.getAllByTestId('genero')).toHaveLength(5);
    expect(within(novela).getAllByTestId('libro-card')).toHaveLength(10);
    expect(within(novela).getByText('Mostrando 10 de 12')).toBeInTheDocument();
  });

  test('filtra por género y vuelve a mostrar todos', async () => {
    const usuario = userEvent.setup();
    renderizar(<Libros />);
    const filtro = await screen.findByLabelText('Género');

    await usuario.selectOptions(filtro, 'Misterio');
    expect(screen.getAllByTestId('libro-card')).toHaveLength(5);
    expect(screen.getByText('El nombre de la rosa')).toBeInTheDocument();
    expect(screen.queryByText('Dune')).not.toBeInTheDocument();

    await usuario.selectOptions(filtro, 'Todos');
    expect(screen.getByText('Dune')).toBeInTheDocument();
  });

  test('muestra un error si la API falla', async () => {
    server.use(http.get('/api/libros', () => new HttpResponse(null, { status: 500 })));
    renderizar(<Libros />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los libros.');
  });
});
