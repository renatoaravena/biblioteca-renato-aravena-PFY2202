function GrupoTabla({ titulo, detalle, columnas, children }) {
  return (
    <tbody data-testid="grupo" aria-label={titulo} className="block lg:table-row-group">
      <tr className="block bg-arce lg:table-row">
        <th colSpan={columnas} scope="rowgroup" className="block px-4 py-2 lg:table-cell">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="font-titulo text-lg font-semibold text-nogal">{titulo}</span>
            <span className="text-sm font-normal">{detalle}</span>
          </div>
        </th>
      </tr>
      {children}
    </tbody>
  );
}

export default GrupoTabla;
