// "2026-03-05" -> "05-03-2026"
export function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('-');
}
