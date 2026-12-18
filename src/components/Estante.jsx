// Cada lomo: [posición x, alto, ancho, clase de color]
const lomos = [
  [14, 150, 26, 'fill-caoba'],
  [41, 172, 34, 'fill-miel'],
  [76, 138, 22, 'fill-crema'],
  [99, 164, 30, 'fill-musgo'],
  [130, 180, 24, 'fill-roble'],
  [155, 146, 36, 'fill-arce'],
  [192, 168, 26, 'fill-ladrillo'],
  [219, 156, 30, 'fill-miel'],
  [250, 176, 28, 'fill-caoba'],
  [279, 142, 24, 'fill-crema'],
  [304, 160, 32, 'fill-roble'],
];
const BASE = 190;

// Ilustración decorativa de la portada
function Estante() {
  return (
    <svg viewBox="0 0 350 206" className="w-full max-w-sm" aria-hidden="true">
      {lomos.map(([x, alto, ancho, color]) => (
        <g key={x}>
          <rect x={x} y={BASE - alto} width={ancho} height={alto} rx="2" className={color} />
          <rect x={x} y={BASE - alto + 18} width={ancho} height="4" className="fill-nogal/40" />
          <rect x={x} y={BASE - 26} width={ancho} height="4" className="fill-nogal/40" />
        </g>
      ))}
      <rect y={BASE} width="350" height="14" rx="2" className="fill-roble" />
    </svg>
  );
}

export default Estante;
