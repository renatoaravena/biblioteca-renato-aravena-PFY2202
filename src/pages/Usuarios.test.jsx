import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import Usuarios from './Usuarios';

describe('Página Usuarios', () => {
  test('lista los usuarios con los libros que pidieron', async () => {
    renderizar(<Usuarios />);
    expect(screen.getByText('Cargando usuarios...')).toBeInTheDocument();

    const usuarios = await screen.findAllByTestId('grupo');
    expect(usuarios).toHaveLength(8);

    const ana = within(usuarios[0]);
    expect(ana.getByText('Ana Rojas')).toBeInTheDocument();
    expect(ana.getByText('ana.rojas@gmail.com')).toBeInTheDocument();
    expect(ana.getAllByTestId('prestamo')).toHaveLength(3);
    expect(ana.getByRole('link', { name: '1984' })).toHaveAttribute('href', '/libros/15');
    expect(ana.getByRole('cell', { name: 'George Orwell' })).toBeInTheDocument();
    expect(ana.getByRole('cell', { name: '978-956-7000-15-9' })).toBeInTheDocument();
  });

  test('avisa cuando un usuario no tiene préstamos', async () => {
    renderizar(<Usuarios />);

    const usuarios = await screen.findAllByTestId('grupo');
    expect(within(usuarios[7]).getByText('No registra préstamos.')).toBeInTheDocument();
  });

  test('filtra los préstamos por estado', async () => {
    renderizar(<Usuarios />);

    await userEvent.click(await screen.findByRole('button', { name: 'Atrasado (2)' }));

    expect(screen.getAllByTestId('prestamo')).toHaveLength(2);
    expect(screen.getAllByTestId('grupo')).toHaveLength(2);
    expect(screen.getByText('Benjamín Soto')).toBeInTheDocument();
    expect(screen.queryByText('Ana Rojas')).not.toBeInTheDocument();
  });

  test('busca por nombre de usuario sin importar tildes ni mayúsculas', async () => {
    renderizar(<Usuarios />);

    const buscador = await screen.findByRole('searchbox', { name: 'Buscar usuario o libro' });
    await userEvent.type(buscador, 'BENJAMIN');

    const usuarios = screen.getAllByTestId('grupo');
    expect(usuarios).toHaveLength(1);
    expect(within(usuarios[0]).getByText('Benjamín Soto')).toBeInTheDocument();
    expect(screen.getAllByTestId('prestamo')).toHaveLength(3);
  });

  test('busca por título del libro y muestra solo ese préstamo', async () => {
    renderizar(<Usuarios />);

    const buscador = await screen.findByRole('searchbox', { name: 'Buscar usuario o libro' });
    await userEvent.type(buscador, 'principito');

    expect(screen.getAllByTestId('grupo')).toHaveLength(2);
    expect(screen.getByText('Carla Muñoz')).toBeInTheDocument();
    expect(screen.getByText('Gabriela Pinto')).toBeInTheDocument();
    const prestamos = screen.getAllByTestId('prestamo');
    expect(prestamos).toHaveLength(2);
    prestamos.forEach((fila) => expect(fila).toHaveTextContent('El principito'));
  });

  test('combina la búsqueda con el filtro por estado', async () => {
    renderizar(<Usuarios />);

    const buscador = await screen.findByRole('searchbox', { name: 'Buscar usuario o libro' });
    await userEvent.type(buscador, '1984');

    expect(screen.getByRole('button', { name: 'Todos (2)' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Atrasado (1)' }));

    expect(screen.getAllByTestId('grupo')).toHaveLength(1);
    expect(screen.getByText('Felipe Araya')).toBeInTheDocument();
  });

  test('avisa cuando la búsqueda no encuentra usuarios', async () => {
    renderizar(<Usuarios />);

    const buscador = await screen.findByRole('searchbox', { name: 'Buscar usuario o libro' });
    await userEvent.type(buscador, 'nadie');

    expect(screen.getByRole('status')).toHaveTextContent('No se encontraron usuarios.');
    expect(screen.queryByTestId('grupo')).not.toBeInTheDocument();
  });

  test('muestra un error si GraphQL falla', async () => {
    server.use(
      graphql.query('ObtenerUsuarios', () => HttpResponse.json({ errors: [{ message: 'Falla' }] }))
    );
    renderizar(<Usuarios />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los usuarios.'
    );
  });
});
