import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';
import { OBTENER_USUARIOS } from '../graphql/queries';
import Cargando from '../components/Cargando';
import FilaPrestamo from '../components/FilaPrestamo';
import FiltroBotones from '../components/FiltroBotones';
import GrupoTabla from '../components/GrupoTabla';
import MensajeError from '../components/MensajeError';
import Tabla from '../components/Tabla';

const columnas = ['Libro', 'Autor', 'ISBN', 'Préstamo', 'Devolución', 'Estado'];
const estados = ['Todos', 'Vigente', 'Atrasado', 'Devuelto'];
const celda = 'block lg:table-cell lg:px-4 lg:py-2.5';

const filtrar = (prestamos, estado) =>
  estado === 'Todos' ? prestamos : prestamos.filter((p) => p.estado === estado);

function Usuarios() {
  const { data, loading, error } = useQuery(OBTENER_USUARIOS);
  const [estado, setEstado] = useState('Todos');

  if (loading) return <Cargando mensaje="Cargando usuarios..." />;
  if (error) return <MensajeError mensaje="No se pudieron cargar los usuarios." />;

  const todos = data.usuarios.flatMap((usuario) => usuario.prestamos);
  const opciones = estados.map((nombre) => ({ nombre, cantidad: filtrar(todos, nombre).length }));
  const visibles = data.usuarios
    .map((usuario) => ({ ...usuario, prestamos: filtrar(usuario.prestamos, estado) }))
    .filter((usuario) => estado === 'Todos' || usuario.prestamos.length > 0);

  return (
    <>
      <h1 className="text-2xl font-bold">Préstamos por usuario</h1>

      <div className="my-4">
        <FiltroBotones
          etiqueta="Estado del préstamo"
          opciones={opciones}
          valor={estado}
          onCambiar={setEstado}
        />
      </div>

      <Tabla columnas={columnas}>
        {visibles.map(({ id, nombre, correo, prestamos }) => (
          <GrupoTabla key={id} titulo={nombre} detalle={correo} columnas={columnas.length}>
            {prestamos.length === 0 && (
              <tr className="block border-t border-arce lg:table-row">
                <td colSpan={columnas.length} className="block px-4 py-2.5 text-corteza lg:table-cell">
                  No registra préstamos.
                </td>
              </tr>
            )}
            {prestamos.map((prestamo) => (
              <FilaPrestamo key={prestamo.id} prestamo={prestamo}>
                <td className={celda}>
                  <Link
                    to={`/libros/${prestamo.libro.id}`}
                    className="font-semibold text-caoba underline underline-offset-4 hover:text-nogal"
                  >
                    {prestamo.libro.titulo}
                  </Link>
                </td>
                <td className={celda}>{prestamo.libro.autor}</td>
                <td className={`${celda} whitespace-nowrap tabular-nums`}>{prestamo.libro.isbn}</td>
              </FilaPrestamo>
            ))}
          </GrupoTabla>
        ))}
      </Tabla>
    </>
  );
}

export default Usuarios;
