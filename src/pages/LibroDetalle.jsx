import { useQuery } from '@apollo/client';
import { Link, useParams } from 'react-router-dom';
import { OBTENER_LIBRO } from '../graphql/queries';
import Cargando from '../components/Cargando';
import Dato from '../components/Dato';
import FilaPrestamo from '../components/FilaPrestamo';
import MensajeError from '../components/MensajeError';

function LibroDetalle() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(OBTENER_LIBRO, { variables: { id } });

  if (loading) return <Cargando mensaje="Cargando detalle..." />;
  if (error) return <MensajeError mensaje={error.message} />;

  const { libro } = data;

  return (
    <>
      <Link to="/libros" className="text-caoba underline underline-offset-4 hover:text-nogal">
        Volver a libros
      </Link>

      <section className="mt-4 rounded-md border border-arce bg-papel p-6 sm:p-8">
        <h1 className="text-3xl font-bold">{libro.titulo}</h1>
        <p className="mt-1 text-lg text-corteza">{libro.autor}</p>

        <dl className="mt-6 grid grid-cols-2 gap-5 border-t border-arce pt-5 md:grid-cols-3">
          <Dato etiqueta="ISBN">{libro.isbn}</Dato>
          <Dato etiqueta="Género">{libro.genero}</Dato>
          <Dato etiqueta="Año de publicación">{libro.anio}</Dato>
          <Dato etiqueta="Copias en total">{libro.copiasTotales}</Dato>
          <Dato etiqueta="Copias prestadas">{libro.copiasPrestadas}</Dato>
          <Dato etiqueta="Copias disponibles">{libro.copiasDisponibles}</Dato>
        </dl>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Usuarios con copias prestadas</h2>
        {libro.prestamosActivos.length === 0 ? (
          <p className="mt-3 text-corteza">Este libro no tiene copias prestadas.</p>
        ) : (
          <ul className="mt-3">
            {libro.prestamosActivos.map((prestamo) => (
              <FilaPrestamo key={prestamo.id} prestamo={prestamo}>
                <p className="font-semibold">{prestamo.usuario.nombre}</p>
                <p className="text-sm text-corteza">{prestamo.usuario.correo}</p>
              </FilaPrestamo>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default LibroDetalle;
