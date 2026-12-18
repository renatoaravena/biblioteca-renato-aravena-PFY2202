import { useDispatch, useSelector } from 'react-redux';
import { buscar, selectBusqueda } from '../store/librosSlice';

function Buscador() {
  const dispatch = useDispatch();
  const busqueda = useSelector(selectBusqueda);

  return (
    <input
      type="search"
      aria-label="Buscar libro"
      placeholder="Buscar por título, autor o ISBN"
      value={busqueda}
      onChange={(e) => dispatch(buscar(e.target.value))}
      className="w-full rounded-md border border-roble bg-papel px-4 py-2.5 placeholder:text-corteza"
    />
  );
}

export default Buscador;
