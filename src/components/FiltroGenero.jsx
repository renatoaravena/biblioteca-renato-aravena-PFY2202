import { useDispatch, useSelector } from 'react-redux';
import { seleccionarGenero, selectGenero, selectGeneros, TODOS } from '../store/librosSlice';

function FiltroGenero() {
  const dispatch = useDispatch();
  const generos = useSelector(selectGeneros);
  const genero = useSelector(selectGenero);

  return (
    <label className="flex items-center gap-3">
      <span className="font-semibold">Género</span>
      <select
        value={genero}
        onChange={(e) => dispatch(seleccionarGenero(e.target.value))}
        className="rounded-md border border-roble bg-papel px-3 py-2"
      >
        {[TODOS, ...generos].map((opcion) => (
          <option key={opcion}>{opcion}</option>
        ))}
      </select>
    </label>
  );
}

export default FiltroGenero;
