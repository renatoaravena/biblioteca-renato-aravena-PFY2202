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
