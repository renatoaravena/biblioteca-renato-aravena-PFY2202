import { useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';
import { OBTENER_USUARIOS } from '../graphql/queries';
import Cargando from '../components/Cargando';
import FilaPrestamo from '../components/FilaPrestamo';
import MensajeError from '../components/MensajeError';

function Usuarios() {
  const { data, loading, error } = useQuery(OBTENER_USUARIOS);

  if (loading) return <Cargando mensaje="Cargando usuarios..." />;
  if (error) return <MensajeError mensaje="No se pudieron cargar los usuarios." />;

  return (
    <>
      <h1 className="text-3xl font-bold">Usuarios y préstamos</h1>

      <div className="mt-6 grid gap-6">
        {data.usuarios.map(({ id, nombre, correo, prestamos }) => (
          <article
            key={id}
            data-testid="usuario"
            className="rounded-md border border-arce bg-papel px-5 pt-5 sm:px-6"
          >
            <h2 className="text-xl font-semibold">{nombre}</h2>
            <p className="mb-4 text-sm text-corteza">{correo}</p>

            {prestamos.length === 0 ? (
              <p className="border-t border-arce py-4 text-corteza">No registra préstamos.</p>
            ) : (
              <ul>
                {prestamos.map((prestamo) => (
                  <FilaPrestamo key={prestamo.id} prestamo={prestamo}>
                    <Link
                      to={`/libros/${prestamo.libro.id}`}
                      className="font-semibold text-caoba underline underline-offset-4 hover:text-nogal"
                    >
                      {prestamo.libro.titulo}
                    </Link>
                    <p className="text-sm text-corteza">
                      {prestamo.libro.autor},{' '}
                      <span className="whitespace-nowrap">ISBN {prestamo.libro.isbn}</span>
                    </p>
                  </FilaPrestamo>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

export default Usuarios;
