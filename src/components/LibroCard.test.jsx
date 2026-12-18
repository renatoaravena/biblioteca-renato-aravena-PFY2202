import { screen } from '@testing-library/react';
import { renderizar } from '../test-utils';
import LibroCard from './LibroCard';

const libro = {
  id: '17',
  titulo: 'Neuromante',
  autor: 'William Gibson',
  isbn: '978-956-7000-17-3',
  copiasPrestadas: 1,
  copiasDisponibles: 0,
  prestatarios: [{ id: '5', nombre: 'Benjamín Soto', fechaDevolucion: '2026-03-20' }],
};

describe('LibroCard', () => {
  test('muestra los datos del libro, sus copias y quién lo tiene', () => {
    renderizar(<LibroCard libro={libro} />);

    expect(screen.getByRole('heading', { name: 'Neuromante' })).toBeInTheDocument();
    expect(screen.getByText('William Gibson')).toBeInTheDocument();
    expect(screen.getByText('ISBN 978-956-7000-17-3')).toBeInTheDocument();
    expect(screen.getByText('Copias prestadas').nextSibling).toHaveTextContent('1');
    expect(screen.getByText('Copias disponibles').nextSibling).toHaveTextContent('0');
    expect(screen.getByText('Benjamín Soto, hasta el 20-03-2026')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/libros/17');
  });

  test('avisa cuando no hay copias prestadas', () => {
    renderizar(
      <LibroCard libro={{ ...libro, copiasPrestadas: 0, copiasDisponibles: 1, prestatarios: [] }} />
    );

    expect(screen.getByText('Sin copias prestadas.')).toBeInTheDocument();
  });
});
