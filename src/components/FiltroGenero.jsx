import { useDispatch, useSelector } from 'react-redux';
import { seleccionarGenero, selectCatalogo, selectGenero, TODOS } from '../store/librosSlice';

function FiltroGenero() {
  const dispatch = useDispatch();
  const catalogo = useSelector(selectCatalogo);
  const genero = useSelector(selectGenero);

  return (
    <label className="flex items-center gap-3">
      <span className="font-semibold">Género</span>
      <select
        value={genero}
        onChange={(e) => dispatch(seleccionarGenero(e.target.value))}
        className="rounded-md border border-roble bg-papel px-3 py-2"
      >
        <option>{TODOS}</option>
        {catalogo.map((grupo) => (
          <option key={grupo.genero}>{grupo.genero}</option>
        ))}
      </select>
    </label>
  );
}

export default FiltroGenero;
