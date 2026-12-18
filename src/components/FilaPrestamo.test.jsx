import { render, screen } from '@testing-library/react';
import FilaPrestamo from './FilaPrestamo';

test('FilaPrestamo muestra las fechas y el estado', () => {
  const prestamo = {
    fechaPrestamo: '2026-03-06',
    fechaDevolucion: '2026-03-20',
    estado: 'Atrasado',
  };
  render(
    <table>
      <tbody>
        <FilaPrestamo prestamo={prestamo}>
          <td>Dune</td>
        </FilaPrestamo>
      </tbody>
    </table>
  );

  expect(screen.getByRole('cell', { name: 'Dune' })).toBeInTheDocument();
  expect(screen.getByRole('cell', { name: 'Préstamo: 06-03-2026' })).toBeInTheDocument();
  expect(screen.getByRole('cell', { name: 'Devolución: 20-03-2026' })).toBeInTheDocument();
  expect(screen.getByRole('cell', { name: 'Atrasado' })).toBeInTheDocument();
});
