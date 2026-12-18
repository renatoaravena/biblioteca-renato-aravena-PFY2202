import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cargarLibros, selectCatalogoVisible, selectEstado } from '../store/librosSlice';
import Cargando from '../components/Cargando';
import FiltroGenero from '../components/FiltroGenero';
import LibroCard from '../components/LibroCard';
import MensajeError from '../components/MensajeError';

function Libros() {
  const dispatch = useDispatch();
  const estado = useSelector(selectEstado);
  const catalogo = useSelector(selectCatalogoVisible);

  useEffect(() => {
    dispatch(cargarLibros());
  }, [dispatch]);

  if (estado === 'error') return <MensajeError mensaje="No se pudieron cargar los libros." />;
  if (estado !== 'listo') return <Cargando mensaje="Cargando libros..." />;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Libros</h1>
        <FiltroGenero />
      </div>

      {catalogo.map(({ genero, total, libros }) => (
        <section key={genero} data-testid="genero" aria-label={genero} className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-4 border-roble pb-2">
            <h2 className="text-2xl font-semibold">{genero}</h2>
            <p className="text-sm text-corteza">
              Mostrando {libros.length} de {total}
            </p>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {libros.map((libro) => (
              <LibroCard key={libro.id} libro={libro} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export default Libros;
