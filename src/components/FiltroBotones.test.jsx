import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FiltroBotones from './FiltroBotones';

test('FiltroBotones marca la opción activa y avisa el cambio', async () => {
  const onCambiar = jest.fn();
  const opciones = [
    { nombre: 'Todos', cantidad: 5 },
    { nombre: 'Prestados', cantidad: 2 },
  ];
  render(
    <FiltroBotones etiqueta="Situación" opciones={opciones} valor="Todos" onCambiar={onCambiar} />
  );

  expect(screen.getByRole('button', { name: 'Todos (5)' })).toHaveAttribute('aria-pressed', 'true');

  await userEvent.click(screen.getByRole('button', { name: 'Prestados (2)' }));
  expect(onCambiar).toHaveBeenCalledWith('Prestados');
});
