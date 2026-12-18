import { screen } from '@testing-library/react';
import { renderizar } from '../test-utils';
import FilaLibro from './FilaLibro';

const libro = {
  id: '17',
  titulo: 'Neuromante',
  autor: 'William Gibson',
  isbn: '978-956-7000-17-3',
  copiasPrestadas: 1,
  copiasDisponibles: 0,
  prestatarios: [
    { id: '5', nombre: 'Benjamín Soto', fechaDevolucion: '2026-03-20', estado: 'Atrasado' },
  ],
};

function renderizarFila(datos) {
  renderizar(
    <table>
      <tbody>
        <FilaLibro libro={datos} />
      </tbody>
    </table>
  );
}

describe('FilaLibro', () => {
  test('muestra los datos del libro, sus copias y quién lo tiene', () => {
    renderizarFila(libro);

    expect(screen.getByRole('link', { name: 'Neuromante' })).toHaveAttribute('href', '/libros/17');
    expect(screen.getByRole('cell', { name: 'William Gibson' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '978-956-7000-17-3' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Prestadas: 1' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Disponibles: 0' })).toBeInTheDocument();
    expect(screen.getByRole('listitem')).toHaveTextContent(
      'Benjamín Soto, hasta el 20-03-2026 (atrasado)'
    );
  });

  test('avisa cuando el libro no está prestado', () => {
    renderizarFila({ ...libro, copiasPrestadas: 0, copiasDisponibles: 1, prestatarios: [] });

    expect(screen.getByText('Sin préstamos')).toBeInTheDocument();
  });
});
