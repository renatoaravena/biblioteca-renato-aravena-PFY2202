// En pantallas pequeñas cada fila se muestra como un bloque
function Tabla({ columnas, children }) {
  return (
    <table className="block w-full border border-arce bg-papel text-left lg:table">
      <thead className="sticky top-0 hidden bg-nogal text-sm text-crema lg:table-header-group">
        <tr>
          {columnas.map((columna) => (
            <th key={columna} scope="col" className="px-4 py-2.5 font-semibold">
              {columna}
            </th>
          ))}
        </tr>
      </thead>
      {children}
    </table>
  );
}

export default Tabla;
