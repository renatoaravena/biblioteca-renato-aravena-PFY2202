import { Link } from 'react-router-dom';
import { formatearFecha } from '../utils/formato';

const celda = 'block lg:table-cell lg:px-4 lg:py-2.5 lg:align-top';

function FilaLibro({ libro }) {
  const { id, titulo, autor, isbn, copiasPrestadas, copiasDisponibles, prestatarios } = libro;
  const prestado = copiasPrestadas > 0;

  return (
    <tr
      data-testid="libro"
      className={`grid grid-cols-2 gap-x-4 border-t border-arce px-4 py-3 lg:table-row ${
        prestado ? 'bg-miel/25' : ''
      }`}
    >
      <td className={`${celda} col-span-2`}>
        <Link
          to={`/libros/${id}`}
          className="font-semibold text-caoba underline underline-offset-4 hover:text-nogal"
        >
          {titulo}
        </Link>
      </td>
      <td className={`${celda} col-span-2`}>{autor}</td>
      <td className={`${celda} col-span-2 whitespace-nowrap tabular-nums`}>{isbn}</td>
      <td className={`${celda} tabular-nums`}>
        <span className="lg:hidden">Prestadas: </span>
        <span className={prestado ? 'font-bold text-caoba' : ''}>{copiasPrestadas}</span>
      </td>
      <td className={`${celda} tabular-nums`}>
        <span className="lg:hidden">Disponibles: </span>
        <span className={copiasDisponibles === 0 ? 'font-bold text-ladrillo' : 'text-musgo'}>
          {copiasDisponibles}
        </span>
      </td>
      <td className={`${celda} col-span-2`}>
        {prestado ? (
          <>
            <span className="lg:hidden">Prestado a:</span>
            <ul>
              {prestatarios.map((p) => (
                <li key={p.id} className="xl:whitespace-nowrap">
                  {p.nombre}, hasta el{' '}
                  <span className="whitespace-nowrap">{formatearFecha(p.fechaDevolucion)}</span>
                  {p.estado === 'Atrasado' && (
                    <strong className="text-ladrillo"> (atrasado)</strong>
                  )}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <span className="text-corteza">Sin préstamos</span>
        )}
      </td>
    </tr>
  );
}

export default FilaLibro;
