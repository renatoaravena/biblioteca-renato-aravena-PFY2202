import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  cargarLibros,
  seleccionarGenero,
  selectCatalogo,
  selectEstado,
  selectResumen,
  TODOS,
} from '../store/librosSlice';
import Cargando from '../components/Cargando';
import Estante from '../components/Estante';
import MensajeError from '../components/MensajeError';

function Inicio() {
  const dispatch = useDispatch();
  const estado = useSelector(selectEstado);
  const catalogo = useSelector(selectCatalogo);
  const resumen = useSelector(selectResumen);

  useEffect(() => {
    dispatch(cargarLibros());
  }, [dispatch]);

  const totales = [
    ['Títulos en catálogo', resumen.titulos],
    ['Copias disponibles', resumen.disponibles],
    ['Copias prestadas', resumen.prestadas],
  ];

  return (
    <>
      <section className="grid items-center gap-8 rounded-lg bg-nogal p-6 sm:p-10 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold text-crema sm:text-4xl">Lecturas para Todos</h1>
          <p className="mt-4 text-lg text-arce">
            Consulta los libros de la biblioteca, cuántas copias quedan disponibles y quién tiene
            las que están prestadas.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/libros"
              onClick={() => dispatch(seleccionarGenero(TODOS))}
              className="rounded-md border border-miel bg-miel px-5 py-2.5 font-semibold text-nogal hover:bg-arce"
            >
              Ver libros
            </Link>
            <Link
              to="/usuarios"
              className="rounded-md border border-miel px-5 py-2.5 font-semibold text-miel hover:bg-caoba hover:text-crema"
            >
              Ver préstamos por usuario
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <Estante />
        </div>
      </section>

      {estado === 'error' && (
        <div className="mt-8">
          <MensajeError mensaje="No se pudieron cargar los libros." />
        </div>
      )}
      {estado === 'cargando' && <Cargando mensaje="Cargando libros..." />}
      {estado === 'listo' && (
        <>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {totales.map(([etiqueta, valor]) => (
              <div key={etiqueta} className="rounded-md border border-arce bg-papel p-5">
                <dt className="text-corteza">{etiqueta}</dt>
                <dd className="font-titulo text-3xl font-bold text-caoba">{valor}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Buscar por género</h2>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {catalogo.map(({ genero, total }) => (
                <li key={genero} className="border-b-2 border-roble">
                  <Link
                    to="/libros"
                    onClick={() => dispatch(seleccionarGenero(genero))}
                    className="flex justify-between gap-4 px-1 py-3 hover:bg-arce"
                  >
                    <span className="font-semibold">{genero}</span>{' '}
                    <span className="text-corteza">{total} títulos</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  );
}

export default Inicio;
