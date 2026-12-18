import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import LibroDetalle from './LibroDetalle';

function renderizarDetalle(id) {
  renderizar(
    <Routes>
      <Route path="/libros/:id" element={<LibroDetalle />} />
    </Routes>,
    { ruta: `/libros/${id}` }
  );
}

describe('Página LibroDetalle', () => {
  test('muestra el libro y los usuarios con copias prestadas', async () => {
    renderizarDetalle('15');
    expect(screen.getByText('Cargando detalle...')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: '1984' })).toBeInTheDocument();
    expect(screen.getByText('George Orwell')).toBeInTheDocument();
    expect(screen.getByText('Copias disponibles').nextSibling).toHaveTextContent('2');
    expect(screen.getAllByTestId('prestamo')).toHaveLength(2);
    expect(screen.getByText('Ana Rojas')).toBeInTheDocument();
    expect(screen.getByText('Felipe Araya')).toBeInTheDocument();
  });

  test('no cuenta como prestadas las copias devueltas', async () => {
    renderizarDetalle('5');

    expect(await screen.findByText('Este libro no tiene copias prestadas.')).toBeInTheDocument();
  });

  test('muestra un error si el libro no existe', async () => {
    renderizarDetalle('999');
    expect(await screen.findByRole('alert')).toHaveTextContent('El libro no existe.');
  });

  test('muestra un error si GraphQL no responde', async () => {
    server.use(graphql.query('ObtenerLibro', () => HttpResponse.error()));
    renderizarDetalle('15');

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
