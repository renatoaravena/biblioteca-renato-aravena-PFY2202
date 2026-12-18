// Texto en minúsculas y sin tildes, para comparar búsquedas
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

// "2026-03-05" -> "05-03-2026"
export function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('-');
}
