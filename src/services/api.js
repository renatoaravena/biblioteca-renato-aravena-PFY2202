// GET /api/libros
export async function obtenerLibros() {
  const respuesta = await fetch('/api/libros');
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al obtener los libros`);
  }
  return respuesta.json();
}
