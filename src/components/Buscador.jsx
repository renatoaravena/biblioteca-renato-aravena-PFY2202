// Barra de búsqueda reutilizable: la página decide qué se busca y dónde se guarda el texto
function Buscador({ etiqueta, placeholder, valor, onCambiar }) {
  return (
    <input
      type="search"
      aria-label={etiqueta}
      placeholder={placeholder}
      value={valor}
      onChange={(e) => onCambiar(e.target.value)}
      className="w-full rounded-md border border-roble bg-papel px-4 py-2.5 placeholder:text-corteza"
    />
  );
}

export default Buscador;
