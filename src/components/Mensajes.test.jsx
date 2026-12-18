import { render, screen } from '@testing-library/react';
import Cargando from './Cargando';
import MensajeError from './MensajeError';

describe('Mensajes', () => {
  test('Cargando muestra el texto por defecto o el recibido', () => {
    const { rerender } = render(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');

    rerender(<Cargando mensaje="Cargando libros..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros...');
  });

  test('MensajeError se muestra como alerta', () => {
    render(<MensajeError mensaje="Algo falló" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Algo falló');
  });
});
