import { screen } from '@testing-library/react';
import { renderizar } from '../test-utils';
import Navbar from './Navbar';

test('Navbar marca como activo el enlace de la ruta actual', () => {
  renderizar(<Navbar />, { ruta: '/libros' });

  expect(screen.getByRole('link', { name: 'Libros' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('href', '/usuarios');
});
