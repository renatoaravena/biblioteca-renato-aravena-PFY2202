import { screen } from '@testing-library/react';
import { renderizar } from '../test-utils';
import Navbar from './Navbar';

test('Navbar marca como activo el enlace de la ruta actual', () => {
  renderizar(<Navbar />, { ruta: '/usuarios' });

  expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Libros' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: 'Libros' })).toHaveAttribute('href', '/');
});
