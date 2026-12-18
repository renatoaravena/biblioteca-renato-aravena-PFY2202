function FiltroBotones({ etiqueta, opciones, valor, onCambiar }) {
  return (
    <div role="group" aria-label={etiqueta} className="flex flex-wrap gap-2">
      {opciones.map(({ nombre, cantidad }) => (
        <button
          key={nombre}
          type="button"
          aria-pressed={nombre === valor}
          onClick={() => onCambiar(nombre)}
          className={`cursor-pointer rounded-md border px-3 py-2 font-semibold ${
            nombre === valor
              ? 'border-caoba bg-caoba text-papel'
              : 'border-roble bg-papel text-nogal hover:bg-arce'
          }`}
        >
          {nombre} ({cantidad})
        </button>
      ))}
    </div>
  );
}

export default FiltroBotones;
