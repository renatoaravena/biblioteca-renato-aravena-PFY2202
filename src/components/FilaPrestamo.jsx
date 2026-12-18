import { formatearFecha } from '../utils/formato';

const colores = {
  Vigente: 'text-musgo',
  Atrasado: 'text-ladrillo',
  Devuelto: 'text-corteza',
};
const celda = 'block lg:table-cell lg:px-4 lg:py-2.5';

// "children" son las celdas propias de cada página: el libro o el usuario
function FilaPrestamo({ prestamo, children }) {
  const { fechaPrestamo, fechaDevolucion, estado } = prestamo;

  return (
    <tr
      data-testid="prestamo"
      className="block border-t border-arce px-4 py-3 lg:table-row"
    >
      {children}
      <td className={`${celda} whitespace-nowrap tabular-nums`}>
        <span className="lg:hidden">Préstamo: </span>
        {formatearFecha(fechaPrestamo)}
      </td>
      <td className={`${celda} whitespace-nowrap tabular-nums`}>
        <span className="lg:hidden">Devolución: </span>
        {formatearFecha(fechaDevolucion)}
      </td>
      <td className={`${celda} font-semibold ${colores[estado]}`}>{estado}</td>
    </tr>
  );
}

export default FilaPrestamo;
