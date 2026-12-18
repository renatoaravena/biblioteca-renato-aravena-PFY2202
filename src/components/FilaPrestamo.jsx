import { formatearFecha } from '../utils/formato';
import Dato from './Dato';

const colores = {
  Vigente: 'border-musgo text-musgo',
  Atrasado: 'border-ladrillo text-ladrillo',
  Devuelto: 'border-corteza text-corteza',
};

// Muestra las fechas y el estado; "children" describe el libro o el usuario
function FilaPrestamo({ prestamo, children }) {
  const { fechaPrestamo, fechaDevolucion, estado } = prestamo;

  return (
    <li
      data-testid="prestamo"
      className="grid gap-3 border-t border-arce py-4 md:grid-cols-[1fr_auto] md:items-center"
    >
      <div>{children}</div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <dl className="flex gap-6">
          <Dato etiqueta="Préstamo">{formatearFecha(fechaPrestamo)}</Dato>
          <Dato etiqueta="Devolución">{formatearFecha(fechaDevolucion)}</Dato>
        </dl>
        <span
          className={`w-24 rounded-full border py-0.5 text-center text-sm font-semibold ${colores[estado]}`}
        >
          {estado}
        </span>
      </div>
    </li>
  );
}

export default FilaPrestamo;
