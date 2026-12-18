import { Link } from 'react-router-dom';
import { formatearFecha } from '../utils/formato';
import Dato from './Dato';

function LibroCard({ libro }) {
  const { id, titulo, autor, isbn, copiasPrestadas, copiasDisponibles, prestatarios } = libro;

  return (
    <article
      data-testid="libro-card"
      className="flex flex-col rounded-md border border-arce bg-papel p-5 shadow-sm"
    >
      <h3 className="text-lg leading-snug font-semibold">{titulo}</h3>
      <p className="text-corteza">{autor}</p>
      <p className="mt-1 text-sm text-corteza tabular-nums">ISBN {isbn}</p>

      <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-arce py-3">
        <Dato etiqueta="Copias prestadas">{copiasPrestadas}</Dato>
        <Dato etiqueta="Copias disponibles">
          <span className={copiasDisponibles === 0 ? 'text-ladrillo' : 'text-musgo'}>
            {copiasDisponibles}
          </span>
        </Dato>
      </dl>

      <div className="mt-3 mb-4 flex-1 text-sm">
        {prestatarios.length === 0 ? (
          <p className="text-corteza">Sin copias prestadas.</p>
        ) : (
          <>
            <p className="text-corteza">Prestado a:</p>
            <ul>
              {prestatarios.map((p) => (
                <li key={p.id}>
                  {p.nombre}, hasta el {formatearFecha(p.fechaDevolucion)}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <Link
        to={`/libros/${id}`}
        aria-label={`Ver detalle de ${titulo}`}
        className="self-start font-semibold text-caoba underline underline-offset-4 hover:text-nogal"
      >
        Ver detalle
      </Link>
    </article>
  );
}

export default LibroCard;
