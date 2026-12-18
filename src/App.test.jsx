import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from './test-utils';
import App from './App';

describe('App', () => {
  test('muestra la página 404 en una ruta que no existe', () => {
    renderizar(<App />, { ruta: '/ruta-inexistente' });

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });

  test('los filtros se mantienen al abrir un libro y volver', async () => {
    const usuario = userEvent.setup();
    renderizar(<App />);

    await usuario.selectOptions(await screen.findByLabelText('Género'), 'Infantil');
    await usuario.click(screen.getByRole('button', { name: 'Prestados (3)' }));
    await usuario.click(screen.getByRole('link', { name: 'Papelucho' }));
    expect(await screen.findByRole('heading', { name: 'Papelucho' })).toBeInTheDocument();

    await usuario.click(screen.getByRole('link', { name: 'Volver a libros' }));
    expect(screen.getByLabelText('Género')).toHaveValue('Infantil');
    expect(screen.getAllByTestId('libro')).toHaveLength(3);
  });
});
