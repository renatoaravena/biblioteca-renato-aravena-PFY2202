import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from './test-utils';
import App from './App';

describe('App', () => {
  test('muestra la página 404 en una ruta que no existe', () => {
    renderizar(<App />, { ruta: '/ruta-inexistente' });

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });

  test('el género elegido en el inicio se mantiene al navegar', async () => {
    const usuario = userEvent.setup();
    renderizar(<App />);

    await usuario.click(await screen.findByRole('link', { name: 'Infantil 4 títulos' }));
    expect(screen.getByLabelText('Género')).toHaveValue('Infantil');
    expect(screen.getAllByTestId('libro-card')).toHaveLength(4);

    await usuario.click(screen.getByRole('link', { name: 'Ver detalle de Papelucho' }));
    expect(await screen.findByRole('heading', { name: 'Papelucho' })).toBeInTheDocument();

    await usuario.click(screen.getByRole('link', { name: 'Volver a libros' }));
    expect(screen.getByLabelText('Género')).toHaveValue('Infantil');

    await usuario.click(screen.getByRole('link', { name: 'Inicio' }));
    await usuario.click(screen.getByRole('link', { name: 'Ver libros' }));
    expect(screen.getByLabelText('Género')).toHaveValue('Todos');
  });
});
