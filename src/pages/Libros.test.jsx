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

  test('muestra el resumen de copias y préstamos', async () => {
    renderizar(<Libros />);

    expect((await screen.findByText('Copias prestadas')).nextSibling).toHaveTextContent('17');
    expect(screen.getByText('Préstamos atrasados').nextSibling).toHaveTextContent('2');
    expect(screen.getByText('Copias disponibles').nextSibling).toHaveTextContent('75');
  });

  test('agrupa los libros por género con un máximo de 10', async () => {
    renderizar(<Libros />);

    const grupos = await screen.findAllByTestId('grupo');
    expect(grupos).toHaveLength(5);
    expect(within(grupos[0]).getByText('Novela')).toBeInTheDocument();
    expect(within(grupos[0]).getByText('Mostrando 10 de 12')).toBeInTheDocument();
    expect(within(grupos[0]).getAllByTestId('libro')).toHaveLength(10);
  });

  test('combina el filtro de género con el de situación', async () => {
    const usuario = userEvent.setup();
    renderizar(<Libros />);

    await usuario.selectOptions(await screen.findByLabelText('Género'), 'Misterio');
    expect(screen.getAllByTestId('libro')).toHaveLength(5);

    await usuario.click(screen.getByRole('button', { name: 'Prestados (2)' }));
    expect(screen.getAllByTestId('libro')).toHaveLength(2);
    expect(screen.getByText('El sabueso de los Baskerville')).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'No prestados (3)' }));
    expect(screen.getAllByTestId('libro')).toHaveLength(3);
    expect(screen.getByText('El nombre de la rosa')).toBeInTheDocument();
    expect(screen.queryByText('El sabueso de los Baskerville')).not.toBeInTheDocument();
  });

  test('busca mientras se escribe y avisa si no hay resultados', async () => {
    const usuario = userEvent.setup();
    renderizar(<Libros />);
    const buscador = await screen.findByRole('searchbox', { name: 'Buscar libro' });

    await usuario.type(buscador, 'christie');
    expect(screen.getAllByTestId('libro')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Prestados (1)' })).toBeInTheDocument();

    await usuario.type(buscador, 'xyz');
    expect(screen.getByText('No se encontraron libros.')).toBeInTheDocument();
    expect(screen.queryByTestId('libro')).not.toBeInTheDocument();

    await usuario.clear(buscador);
    expect(screen.getAllByTestId('grupo')).toHaveLength(5);
  });

  test('muestra un error si la API falla', async () => {
    server.use(http.get('/api/libros', () => new HttpResponse(null, { status: 500 })));
    renderizar(<Libros />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los libros.');
  });
});
