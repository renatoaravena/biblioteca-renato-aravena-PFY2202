import { screen, within } from '@testing-library/react';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import Usuarios from './Usuarios';

describe('Página Usuarios', () => {
  test('lista los usuarios con los libros que pidieron', async () => {
    renderizar(<Usuarios />);
    expect(screen.getByText('Cargando usuarios...')).toBeInTheDocument();

    const usuarios = await screen.findAllByTestId('usuario');
    expect(usuarios).toHaveLength(8);

    const ana = within(usuarios[0]);
    expect(ana.getByRole('heading', { name: 'Ana Rojas' })).toBeInTheDocument();
    expect(ana.getAllByTestId('prestamo')).toHaveLength(3);
    expect(ana.getByRole('link', { name: '1984' })).toHaveAttribute('href', '/libros/15');
    expect(ana.getByText(/George Orwell/)).toHaveTextContent('ISBN 978-956-7000-15-9');
    expect(ana.getAllByText('Vigente')).toHaveLength(2);
    expect(ana.getByText('Devuelto')).toBeInTheDocument();
  });

  test('avisa cuando un usuario no tiene préstamos', async () => {
    renderizar(<Usuarios />);

    const usuarios = await screen.findAllByTestId('usuario');
    expect(within(usuarios[7]).getByText('No registra préstamos.')).toBeInTheDocument();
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
