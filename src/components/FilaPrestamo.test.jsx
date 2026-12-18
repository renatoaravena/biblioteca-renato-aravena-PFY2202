import { render, screen } from '@testing-library/react';
import FilaPrestamo from './FilaPrestamo';

test('FilaPrestamo muestra las fechas y el estado', () => {
  const prestamo = {
    fechaPrestamo: '2026-03-06',
    fechaDevolucion: '2026-03-20',
    estado: 'Atrasado',
  };
  render(
    <ul>
      <FilaPrestamo prestamo={prestamo}>Dune</FilaPrestamo>
    </ul>
  );

  expect(screen.getByText('Dune')).toBeInTheDocument();
  expect(screen.getByText('06-03-2026')).toBeInTheDocument();
  expect(screen.getByText('20-03-2026')).toBeInTheDocument();
  expect(screen.getByText('Atrasado')).toBeInTheDocument();
});
