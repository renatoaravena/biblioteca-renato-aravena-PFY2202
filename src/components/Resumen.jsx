import { useSelector } from 'react-redux';
import { selectResumen } from '../store/librosSlice';

function Resumen() {
  const { prestadas, atrasadas, disponibles, titulos } = useSelector(selectResumen);
  const datos = [
    ['Copias prestadas', prestadas, 'text-caoba'],
    ['Préstamos atrasados', atrasadas, 'text-ladrillo'],
    ['Copias disponibles', disponibles, 'text-musgo'],
    ['Títulos', titulos, 'text-nogal'],
  ];

  return (
    <dl className="grid grid-cols-2 border border-arce bg-papel md:grid-cols-4">
      {datos.map(([etiqueta, valor, color]) => (
        <div key={etiqueta} className="flex flex-row-reverse items-baseline justify-end gap-2 px-4 py-3">
          <dt className="text-sm text-corteza">{etiqueta}</dt>
          <dd className={`text-2xl font-bold tabular-nums ${color}`}>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}

export default Resumen;
