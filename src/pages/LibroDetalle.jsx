import { useQuery } from '@apollo/client';
import { Link, useParams } from 'react-router-dom';
import { OBTENER_LIBRO } from '../graphql/queries';
import Cargando from '../components/Cargando';
import Dato from '../components/Dato';
import FilaPrestamo from '../components/FilaPrestamo';
import MensajeError from '../components/MensajeError';
import Tabla from '../components/Tabla';

const columnas = ['Usuario', 'Correo', 'Préstamo', 'Devolución', 'Estado'];
const celda = 'block lg:table-cell lg:px-4 lg:py-2.5';

function LibroDetalle() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(OBTENER_LIBRO, { variables: { id } });

  if (loading) return <Cargando mensaje="Cargando detalle..." />;
  if (error) return <MensajeError mensaje={error.message} />;

  const { libro } = data;

  return (
    <>
      <Link to="/" className="text-caoba underline underline-offset-4 hover:text-nogal">
        Volver a libros
      </Link>

      <section className="mt-4 border border-arce bg-papel p-5">
        <h1 className="text-2xl font-bold">{libro.titulo}</h1>
        <p className="text-corteza">{libro.autor}</p>

        <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-arce pt-4 lg:grid-cols-3">
          <Dato etiqueta="ISBN">{libro.isbn}</Dato>
          <Dato etiqueta="Género">{libro.genero}</Dato>
          <Dato etiqueta="Año de publicación">{libro.anio}</Dato>
          <Dato etiqueta="Copias en total">{libro.copiasTotales}</Dato>
          <Dato etiqueta="Copias prestadas">{libro.copiasPrestadas}</Dato>
          <Dato etiqueta="Copias disponibles">{libro.copiasDisponibles}</Dato>
        </dl>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-xl font-semibold">Usuarios con copias prestadas</h2>
        {libro.prestamosActivos.length === 0 ? (
          <p className="text-corteza">Este libro no tiene copias prestadas.</p>
        ) : (
          <Tabla columnas={columnas}>
            <tbody className="block lg:table-row-group">
              {libro.prestamosActivos.map((prestamo) => (
                <FilaPrestamo key={prestamo.id} prestamo={prestamo}>
                  <td className={`${celda} font-semibold`}>{prestamo.usuario.nombre}</td>
                  <td className={celda}>{prestamo.usuario.correo}</td>
                </FilaPrestamo>
              ))}
            </tbody>
          </Tabla>
        )}
      </section>
    </>
  );
}

export default LibroDetalle;
