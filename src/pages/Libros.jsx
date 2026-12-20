import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  buscar,
  cargarLibros,
  seleccionarSituacion,
  selectBusqueda,
  selectCatalogo,
  selectEstado,
  selectSituacion,
  selectSituaciones,
} from '../store/librosSlice';
import Buscador from '../components/Buscador';
import Cargando from '../components/Cargando';
import FilaLibro from '../components/FilaLibro';
import FiltroBotones from '../components/FiltroBotones';
import FiltroGenero from '../components/FiltroGenero';
import GrupoTabla from '../components/GrupoTabla';
import MensajeError from '../components/MensajeError';
import Resumen from '../components/Resumen';
import Tabla from '../components/Tabla';

const columnas = ['Título', 'Autor', 'ISBN', 'Prestadas', 'Disponibles', 'Prestado a'];

function Libros() {
  const dispatch = useDispatch();
  const estado = useSelector(selectEstado);
  const catalogo = useSelector(selectCatalogo);
  const situacion = useSelector(selectSituacion);
  const situaciones = useSelector(selectSituaciones);
  const busqueda = useSelector(selectBusqueda);

  useEffect(() => {
    dispatch(cargarLibros());
  }, [dispatch]);

  if (estado === 'error') return <MensajeError mensaje="No se pudieron cargar los libros." />;
  if (estado !== 'listo') return <Cargando mensaje="Cargando libros..." />;

  return (
    <>
      <h1 className="text-2xl font-bold">Libros y préstamos</h1>

      <div className="mt-4">
        <Resumen />
      </div>

      <div className="mt-4">
        <Buscador
          etiqueta="Buscar libro"
          placeholder="Buscar por título, autor o ISBN"
          valor={busqueda}
          onCambiar={(texto) => dispatch(buscar(texto))}
        />
      </div>

      <div className="my-4 flex flex-wrap items-center justify-between gap-4">
        <FiltroBotones
          etiqueta="Situación"
          opciones={situaciones}
          valor={situacion}
          onCambiar={(nombre) => dispatch(seleccionarSituacion(nombre))}
        />
        <FiltroGenero />
      </div>

      {catalogo.length === 0 && <p role="status">No se encontraron libros.</p>}
      {catalogo.length > 0 && (
        <Tabla columnas={columnas}>
          {catalogo.map(({ genero, total, libros }) => (
            <GrupoTabla
              key={genero}
              titulo={genero}
              detalle={`Mostrando ${libros.length} de ${total}`}
              columnas={columnas.length}
            >
              {libros.map((libro) => (
                <FilaLibro key={libro.id} libro={libro} />
              ))}
            </GrupoTabla>
          ))}
        </Tabla>
      )}
    </>
  );
}

export default Libros;
